---
title: "Read a recipe result from JSON"
topic_id: core.server.stack-from-recipe-json
kind: reference
folders:
  - server_scripts
---

Load `dev.latvian.mods.kubejs.item.ItemStackJS` with `Java.loadClass()`. Passing a Gson object with `item` set to `minecraft:birch_planks` and `count` set to 4 into `resultFromRecipeJson()` returned four birch planks. Calling `toItemString()` on the class with this stack returned `'4x minecraft:birch_planks'`, including the quotes.
