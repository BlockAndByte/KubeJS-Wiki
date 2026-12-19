---
title: "Read crafting actions from JSON"
topic_id: core.server.parse-ingredient-actions
kind: reference
folders:
  - server_scripts
---

The Java helper `IngredientAction.parseList` read keep, damage, replace, consume and custom actions from a JSON array. It skipped an unknown action and returned an empty list for an object. The keep action retained its slot and ingredient checks.
