---
title: "Inspect shaped recipe keys"
topic_id: core.server.recipe-schema-keys
kind: reference
folders:
  - server_scripts
---

Inside `event.forEachRecipe`, call `r.getSchema()` on the recipe `r` and store the returned schema as `s`. For the diamond pickaxe, `s.minRequiredArguments()` returned three. These are the result, the pattern and the symbol mapping.

With `s` holding the schema, `s.getOptionalKey('missing')` returned null. `s.getKey('missing')` threw an error. Use the optional lookup when checking recipes with different sets of keys.

Read the output directly with `r.get('result').id` or pass the key to `r.getValue(s.getKey('result')).id`. Both returned `minecraft:diamond_pickaxe`.
