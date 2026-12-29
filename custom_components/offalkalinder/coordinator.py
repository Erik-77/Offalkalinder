"""Six-hour refresh with an entry-specific persistent fallback."""

import logging
from datetime import date, datetime, timedelta

from homeassistant.const import CONF_URL
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .feed import DOMAIN, FeedError, Rows, fetch

_LOGGER = logging.getLogger(__name__)


def storage(hass, entry):
    return Store(hass, 1, f"{DOMAIN}.{entry.entry_id}")


class Schedule(DataUpdateCoordinator[Rows]):
    def __init__(self, hass, entry):
        super().__init__(
            hass,
            _LOGGER,
            name=DOMAIN,
            config_entry=entry,
            update_interval=timedelta(hours=6),
        )
        self.store = storage(hass, entry)
        self.last_good = None
        self.stale = False
        self.saved = None

    async def _async_setup(self):
        try:
            old = await self.store.async_load()
            if not old:
                return
            stamp = datetime.fromisoformat(old["stamp"])
            rows = tuple(sorted((date.fromisoformat(d), t) for d, t in old["items"]))
            if stamp.tzinfo and all(isinstance(t, str) and t for d, t in rows):
                self.saved = rows
                self.last_good = stamp
        except (HomeAssistantError, OSError, TypeError, KeyError, ValueError):
            _LOGGER.warning("Lokale kalender kon niet worden geladen")

    async def _async_update_data(self):
        try:
            rows = await fetch(self.hass, self.config_entry.data[CONF_URL])
            if rows and rows[-1][0] < dt_util.now().date():
                raise FeedError("empty")
        except FeedError as exc:
            self.stale = True
            if self.saved is None:
                raise UpdateFailed(f"Ôffalkalinder: {exc}") from None
            return self.saved
        self.saved = rows
        self.last_good = dt_util.utcnow()
        self.stale = False
        try:
            await self.store.async_save(
                {
                    "stamp": self.last_good.isoformat(),
                    "items": [[d.isoformat(), t] for d, t in rows],
                }
            )
        except (HomeAssistantError, OSError):
            _LOGGER.warning("Kalender kon niet lokaal worden bewaard")
        return rows

    @property
    def upcoming(self):
        today = dt_util.now().date()
        return [(d, t) for d, t in self.data if d >= today]
