---
title: "Find the right recipe helper"
topic_id: core.server.recipe-helper-names
kind: reference
folders:
  - server_scripts
---

Inside `ServerEvents.recipes`, use a direct helper or look up the Minecraft recipe type under `event.recipes.minecraft`.

| Recipe | Direct helper | Namespaced helper |
| --- | --- | --- |
| Campfire | `event.campfireCooking` | `event.recipes.minecraft.campfire_cooking` |
| Smithing upgrade | `event.smithing` | `event.recipes.minecraft.smithing_transform` |
| Armor trim | `event.smithingTrim` | `event.recipes.minecraft.smithing_trim` |

## Issues

> The declarations suggest that the names with underscores are available directly on `event`. On this build, all three returned `undefined` there. The namespaced forms loaded the cod, netherite hoe and armor trim recipes.
