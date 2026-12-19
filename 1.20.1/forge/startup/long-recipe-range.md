---
title: "Adjust a recipe long range"
topic_id: core.startup.long-recipe-range
kind: reference
folders:
  - startup_scripts
---

Load `dev.latvian.mods.kubejs.recipe.component.NumberComponent` with `Java.loadClass()`. Its `longRange(1, 9)` created the initial range. Calling `min(3).max(7)` produced a new range. It read 0 as 3, 12 as 7 and 4.5 as 4.
