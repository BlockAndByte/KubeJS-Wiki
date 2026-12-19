---
title: "Rename a recipe component key"
topic_id: core.server.map-recipe-key
kind: reference
folders:
  - server_scripts
---

`SimpleMappingRecipeComponent.to(source, {first: 'second'})` moved the value to `second` in the original Java map, overwriting the previous value. A missing source key created nothing. Use a copy if you need the original keys.
