---
title: "Convert a sized ingredient to JSON"
topic_id: core.server.sized-json
kind: reference
folders:
  - server_scripts
---

Choose the conversion method for the type of ingredient you have. A flat result places the ingredient and quantity side by side. A nested result puts the ingredient details under `ingredient`.

| Ingredient | Flat | Nested |
| --- | --- | --- |
| Item | `kjs$toFlatJson()` | `kjs$toNestedJson()` |
| Fluid | `toFlatJson()` | `toNestedJson()` |

For three sticks, the flat result had `item` and `count`. The nested result had `ingredient.item` and `count`. For 300 units of water, the corresponding fields were `fluid` or `ingredient.fluid` and `amount`.

## Issues

> Calling `toFlatJson()` or `toNestedJson()` without the prefix on a sized item ingredient failed. Keep `kjs$` for the item methods.
