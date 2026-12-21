---
title: "Match no recipes"
topic_id: core.server.false-recipe-filter
kind: reference
folders:
  - server_scripts
---

Use `'-'` to match no recipes. In the diamond pickaxe check, `'-'` rejected the recipe and `'*'` accepted it.

## Issues

> A freshly constructed `ConstantFilter(false)` returned false when tested directly but true after `RecipeFilter.wrap`. The built-in `ConstantFilter.FALSE` retained its value after wrapping.
