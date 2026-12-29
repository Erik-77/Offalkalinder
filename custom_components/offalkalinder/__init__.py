"""Ôffalkalinder for Home Assistant."""

from pathlib import Path

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import callback
from homeassistant.helpers.event import async_track_time_change

from .coordinator import Schedule, storage
from .feed import DOMAIN as DOMAIN

PLATFORMS = [Platform.SENSOR, Platform.CALENDAR]


async def async_setup(hass, config):
    """Expose just the card module, never the configuration or cache."""
    if "frontend" in hass.config.components:
        url = "/offalkalinder/kaart-2.1.0.js"
        module = Path(__file__).with_name("kaart.js")
        await hass.http.async_register_static_paths(
            [StaticPathConfig(url, str(module), cache_headers=False)]
        )
        frontend.add_extra_js_url(hass, url)
    return True


async def async_setup_entry(hass, entry):
    schedule = Schedule(hass, entry)
    entry.runtime_data = schedule
    await schedule.async_config_entry_first_refresh()

    @callback
    def midnight(now):
        schedule.async_update_listeners()

    entry.async_on_unload(
        async_track_time_change(hass, midnight, hour=0, minute=0, second=0)
    )
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)


async def async_unload_entry(hass, entry):
    await hass.config_entries.async_unload_platforms_or_raise(entry, PLATFORMS)


async def async_remove_entry(hass, entry):
    await storage(hass, entry).async_remove()
