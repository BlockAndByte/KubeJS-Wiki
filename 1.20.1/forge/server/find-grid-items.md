---
title: "Find ingredients on the grid"
topic_id: core.recipes.find-grid-items
kind: reference
folders:
  - server_scripts
---

On a 3 by 3 grid, `grid.findAll()` returned nine stacks including five empty slots. Passing `'minecraft:stick'` returned two sticks. With the same two diamonds present, `grid.find('minecraft:diamond', 1)` found the second and skipping two returned an empty stack.
