"""Read the address-specific all-day collection subscription."""

import asyncio
import re
from datetime import date, datetime, timedelta

from homeassistant.helpers.httpx_client import get_async_client
from httpx2 import HTTPError
from ical.calendar_stream import IcsCalendarStream
from ical.event import EventStatus
from ical.exceptions import CalendarParseError

DOMAIN = "offalkalinder"
URL = re.compile(r"https://offalkalinder[.]nl/ical/[0-9]{16}")
TYPES = {
    "Grijze container / Sortibak": "restafval",
    "Groene container / Biobak": "gft",
    "Oud papier": "papier",
    "Kerstbomeninzameling": "kerstbomen",
}
type Rows = tuple[tuple[date, str], ...]


class FeedError(Exception):
    """Only contain a safe error code."""


def parse(text: str) -> Rows:
    """Fail closed on unexpected formats so the cache is not silently lost."""
    text = text.removeprefix("\ufeff").strip()
    if not text.startswith("BEGIN:VCALENDAR") or not text.endswith("END:VCALENDAR"):
        raise FeedError("invalid_calendar")
    try:
        calendar = IcsCalendarStream.calendar_from_ics(text)
        if len(calendar.events) != text.count("BEGIN:VEVENT"):
            raise FeedError("invalid_calendar")
        items = set()
        for event in calendar.events:
            if event.status == EventStatus.CANCELLED:
                continue
            day = event.start
            title = " ".join((event.summary or "").split())
            if (
                not isinstance(day, date)
                or isinstance(day, datetime)
                or not title
                or len(title) > 160
                or event.rrule
                or event.rdate
                or (event.end is not None and event.end != day + timedelta(days=1))
            ):
                raise FeedError("invalid_calendar")
            items.add((day, title))
    except (
        CalendarParseError,
        TypeError,
        ValueError,
        OverflowError,
        IndexError,
        KeyError,
    ):
        raise FeedError("invalid_calendar") from None
    if not calendar.events:
        raise FeedError("empty")
    return tuple(sorted(items))


async def fetch(hass, url: str) -> Rows:
    if not URL.fullmatch(url):
        raise FeedError("invalid_url")
    try:
        async with asyncio.timeout(25):
            async with get_async_client(hass).stream(
                "GET", url, follow_redirects=False, timeout=20
            ) as response:
                if response.status_code != 200:
                    raise FeedError("cannot_connect")
                buf = bytearray()
                async for chunk in response.aiter_bytes():
                    buf.extend(chunk)
                    if len(buf) > 1_000_000:
                        raise FeedError("invalid_calendar")
        return await hass.async_add_executor_job(parse, buf.decode("utf-8-sig"))
    except UnicodeError:
        raise FeedError("invalid_calendar") from None
    except (TimeoutError, HTTPError, OSError):
        raise FeedError("cannot_connect") from None
