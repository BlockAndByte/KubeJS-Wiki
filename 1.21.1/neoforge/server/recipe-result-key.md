---
title: "Set the result of a shaped recipe"
topic_id: core.server.recipe-result-key
kind: reference
folders:
  - server_scripts
---

In a shaped recipe callback, `recipe.set('result', stack)` accepts the field name. `recipe.setValue(key, stack)` accepts the key returned by `recipe.getSchema().getKey('result')`.

The first call changed the diamond pickaxe result to a diamond hoe. The second changed it to a diamond axe. After loading, the recipe kept its pickaxe ID and produced the axe.
