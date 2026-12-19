---
title: "Filter stacks with a predicate"
topic_id: core.server.custom-ingredient
kind: reference
folders:
  - server_scripts
---

An ingredient created with `Ingredient.custom('minecraft:stick', stack => stack.count > 1)` accepted two sticks. It rejected a single stick and two coal. A predicate without a parent also worked.
