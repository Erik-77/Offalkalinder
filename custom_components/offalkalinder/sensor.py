"""Next date by stream and a daily summary, including simultaneous collections."""

from datetime import timedelta

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import EntityCategory
from homeassistant.util import dt as dt_util

from .entity import WasteEntity
from .feed import TYPES

PARALLEL_UPDATES = 0
ICONS = {
    "restafval": "trash-can-outline",
    "gft": "leaf",
    "papier": "newspaper",
    "kerstbomen": "pine-tree",
    "vandaag": "calendar-today",
    "morgen": "calendar-arrow-right",
    "volgende": "truck-outline",
    "datum": "calendar",
    "dagen": "calendar-clock",
    "status": "cloud-check-outline",
    "laatste_update": "update",
}


class CollectionSensor(WasteEntity, SensorEntity):
    def __init__(self, schedule, key):
        super().__init__(schedule, key)
        self.key = key
        self._attr_icon = "mdi:" + ICONS[key]
        if key in TYPES.values() or key == "datum":
            self._attr_device_class = SensorDeviceClass.DATE
        if key in ("status", "laatste_update"):
            self._attr_entity_category = EntityCategory.DIAGNOSTIC
        if key == "laatste_update":
            self._attr_device_class = SensorDeviceClass.TIMESTAMP
        if key == "status":
            self._attr_device_class = SensorDeviceClass.ENUM
            self._attr_options = ["live", "cache", "empty", "expired"]

    @property
    def native_value(self):
        c = self.coordinator
        rows = c.upcoming
        today = dt_util.now().date()
        if self.key == "status":
            if c.stale:
                return "cache" if rows else "expired"
            return "live" if rows else "empty"
        if self.key == "laatste_update":
            return c.last_good
        if not rows:
            return None
        first = rows[0][0]
        if self.key == "datum":
            return first
        if self.key == "dagen":
            return (first - today).days
        if self.key in TYPES.values():
            return next((d for d, t in rows if TYPES.get(t) == self.key), None)
        day = {"vandaag": today, "morgen": today + timedelta(days=1)}.get(
            self.key, first
        )
        if day > rows[-1][0]:
            return None
        titles = [t for d, t in rows if d == day]
        return ", ".join(titles)[:255] if titles else "Geen"

    @property
    def extra_state_attributes(self):
        if self.key != "status":
            return None
        rows = self.coordinator.upcoming
        return {
            "uit_cache": self.coordinator.stale,
            "aantal_ophaalmomenten": len(rows),
            "laatste_ophaaldatum": rows[-1][0].isoformat() if rows else None,
        }


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([CollectionSensor(entry.runtime_data, k) for k in ICONS])
