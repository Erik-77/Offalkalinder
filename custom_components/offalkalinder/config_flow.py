"""Configure by pasting a subscription link once."""

from hashlib import sha256

import probatio
from homeassistant.config_entries import ConfigFlow
from homeassistant.const import CONF_URL
from homeassistant.util import dt as dt_util

from .feed import DOMAIN, URL, FeedError, fetch


class OffalkalinderFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input is not None:
            url = user_input[CONF_URL].strip()
            if not URL.fullmatch(url):
                errors[CONF_URL] = "invalid_url"
            else:
                await self.async_set_unique_id(sha256(url.encode()).hexdigest())
                self._abort_if_unique_id_configured()
                try:
                    items = await fetch(self.hass, url)
                    if not items or items[-1][0] < dt_util.now().date():
                        raise FeedError("empty")
                except FeedError as exc:
                    errors["base"] = str(exc)
                else:
                    return self.async_create_entry(
                        title="Ôffalkalinder", data={CONF_URL: url}
                    )
        return self.async_show_form(
            step_id="user",
            errors=errors,
            data_schema=probatio.Schema(
                {probatio.Required(probatio.Secret(CONF_URL)): str}
            ),
        )
