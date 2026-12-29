"""Shared service identity. Never put address details into state."""

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .feed import DOMAIN


class WasteEntity(CoordinatorEntity):
    _attr_has_entity_name = True

    def __init__(self, schedule, key):
        super().__init__(schedule)
        entry_id = schedule.config_entry.entry_id
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name="Afval",
            entry_type=DeviceEntryType.SERVICE,
        )
        self._attr_unique_id = f"{entry_id}_{key}"
        self._attr_translation_key = key
