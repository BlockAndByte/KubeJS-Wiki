---
title: "Check a custom ingredient predicate"
topic_id: core.server.helper-custom-predicate
kind: reference
folders:
  - server_scripts
---

The predicate overload of `IngredientHelper.custom()` accepted a stick and rejected an oak log.

## Issues

The supplied logs parent did not constrain the predicate on Forge. Check the parent in your predicate if you need both conditions.
