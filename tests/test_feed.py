"""Run from repository root with HA Core and ical installed, without an address."""

import unittest
from datetime import date

from custom_components.offalkalinder.feed import URL, FeedError, parse


def sample(*events):
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:test"]
    for i, (day, title, status) in enumerate(events):
        lines.extend(
            [
                "BEGIN:VEVENT",
                f"UID:demo{i}",
                "DTSTAMP:20300101T010000Z",
                f"DTSTART;VALUE=DATE:{day}",
                f"SUMMARY:{title}",
                f"STATUS:{status}",
                "BEGIN:VALARM",
                "TRIGGER:-PT12H",
                "ACTION:DISPLAY",
                "DESCRIPTION:Ignore this text",
                "END:VALARM",
                "END:VEVENT",
            ]
        )
    return "\r\n".join([*lines, "END:VCALENDAR"])


class TestFeed(unittest.TestCase):
    def test_order_and_cancel(self):
        value = sample(
            ("20300113", "Oud papier", "CONFIRMED"),
            ("20300111", "Textiel", "CONFIRMED"),
            ("20300111", "Oud papier", "CONFIRMED"),
            ("20300111", "Oud papier", "CONFIRMED"),
            ("20300101", "Bladeren", "CANCELLED"),
        )
        self.assertEqual(
            parse(value),
            (
                (date(2030, 1, 11), "Oud papier"),
                (date(2030, 1, 11), "Textiel"),
                (date(2030, 1, 13), "Oud papier"),
            ),
        )

    def test_bad_calendars(self):
        good = sample(("20300101", "Textiel", "CONFIRMED"))
        for bad in [
            "<html>",
            sample(),
            good[:-8],
            good.replace("20300101", "20301399"),
            good.replace("SUMMARY:", "RRULE:FREQ=DAILY\r\nSUMMARY:"),
        ]:
            with self.subTest(bad=bad), self.assertRaises(FeedError):
                parse(bad)

    def test_host_restriction(self):
        for url in [
            "https://example.org/ical/" + "0" * 16,
            "https://offalkalinder.nl/ical/1",
            "https://offalkalinder.nl/ical/" + "0" * 16 + "?s=1",
        ]:
            self.assertIsNone(URL.fullmatch(url))


if __name__ == "__main__":
    unittest.main()
