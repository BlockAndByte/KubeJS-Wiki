---
title: "Inspect a loaded recipe"
topic_id: core.server.recipe-holder
kind: reference
folders:
  - server_scripts
---

For a known recipe, `server.recipeManager.byKey('minecraft:diamond_pickaxe').get()` returns its holder. The example uses the vanilla diamond pickaxe recipe. Check that a recipe exists before using `get()` on an optional result.

| Holder property | Result |
| --- | --- |
| `mod` | `minecraft` |
| `type` | `minecraft:crafting_shaped` |
| `group` | Empty string |
| `recipe` | The same recipe as `value()` |

Use `getOrCreateId()` on this holder to read `minecraft:diamond_pickaxe`.
