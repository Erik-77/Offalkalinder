"""A read-only local-date calendar with an exclusive end."""

from datetime import timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.util import dt as dt_util

from .entity import WasteEntity

PARALLEL_UPDATES = 0


def event_for(day, title):
    return CalendarEvent(start=day, end=day + timedelta(days=1), summary=title)


class CollectionsCalendar(WasteEntity, CalendarEntity):
    @property
    def event(self):
        items = self.coordinator.upcoming
        return event_for(*items[0]) if items else None

    async def async_get_events(self, hass, start_date, end_date):
        if end_date <= start_date:
            return []
        return [
            event_for(day, title)
            for day, title in self.coordinator.data
            if dt_util.start_of_local_day(day) < end_date
            and dt_util.start_of_local_day(day + timedelta(days=1)) > start_date
        ]


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([CollectionsCalendar(entry.runtime_data, "kalender")])
