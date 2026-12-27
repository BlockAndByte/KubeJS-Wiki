---
title: "Check whether a component reset restores a value"
topic_id: core.startup.reset-modified-components
kind: reference
folders:
  - startup_scripts
---

Inside `ItemEvents.modification`, calling `item.resetComponents()` after removing `minecraft:repair_cost` left the component absent on a diamond sword.

## Issues

> A second reset after setting the cost to 12 left the loaded sword at 12. To undo a change in this callback, save the original value before editing it and check the final value after loading.

## Related tasks

- [Change beetroot nutrition](modify-food.md)
