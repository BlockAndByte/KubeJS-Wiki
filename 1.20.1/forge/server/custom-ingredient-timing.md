---
title: "Choose when to create a custom ingredient"
topic_id: core.server.custom-ingredient-timing
kind: reference
folders:
  - server_scripts
---

A stick ingredient with the predicate `stack => stack.count > 1` accepted two sticks and rejected one in both phases.

## Issues

Created in `StartupEvents.init`, it also accepted two coal. Created in `ServerEvents.loaded`, it rejected coal. After an `IngredientJS.ofJson` round trip, the startup copy accepted all three stacks and the later copy rejected all three. Recreate the predicate in the server script instead of passing it through JSON.
