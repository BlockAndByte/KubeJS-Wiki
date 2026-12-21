---
title: "Limit an attribute value"
topic_id: core.startup.attribute-range
kind: reference
folders:
  - startup_scripts
---

Inside `StartupEvents.registry('attribute', event => { ... })`, use `.range(defaultValue, minimum, maximum)` on the new attribute.

With `.range(10, 1, 15).attachToPlayers()`, a player started with a base value of 10. Setting the base to 22 produced a total of 15. Setting it to 0 produced a total of 1. Read the total with `player.getAttributeTotalValue(id)` to see the limit take effect.
