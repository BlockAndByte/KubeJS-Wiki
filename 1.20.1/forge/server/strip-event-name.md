---
title: "Convert an ID to an event name"
topic_id: core.server.strip-event-name
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.stripEventName('minecraft:tools/diamond-hoe')` returns `minecraft.tools.diamond_hoe`. For a resource location object, `Helpers.stripIdForEvent()` gives the same result.
