---
title: "Set composting chance"
topic_id: core.server.compost-chance
kind: reference
folders:
  - server_scripts
---

In `ServerEvents.compostableRecipes`, `event.add('minecraft:stick', 0.5, true)` gives a stick a 50% composting chance and allows villagers to compost it. The two-argument form `event.add('minecraft:diamond', 0.25)` set the diamond chance to 25%.

`event.addReplace('minecraft:gold_ingot', 1, true)` set a 100% chance with villager composting enabled. Use `event.removeAll()` with care. The loaded map lost both a previously added coal entry and the vanilla wheat entry.
