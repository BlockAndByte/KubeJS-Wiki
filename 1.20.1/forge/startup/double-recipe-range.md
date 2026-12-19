---
title: "Adjust a recipe double range"
topic_id: core.startup.double-recipe-range
kind: reference
folders:
  - startup_scripts
---

Load `dev.latvian.mods.kubejs.recipe.component.NumberComponent` with `Java.loadClass()`. Its `doubleRange(1, 9)` created the initial range. Calling `min(3).max(7)` produced a new range. It read 0 as 3, 12 as 7 and 4.5 as 4.5.
