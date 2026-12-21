---
title: "Check support for an output chance"
topic_id: core.server.item-output-chance
kind: reference
folders:
  - server_scripts
---

The old `ItemStack.withChance` helper cannot set a random output chance on this build. When adapting a recipe, check whether the recipe type itself accepts an output chance.

Calling `withChance(0.5)` on a diamond hoe stack raised an unsupported-method error. It did not create a result with a 50% chance.
