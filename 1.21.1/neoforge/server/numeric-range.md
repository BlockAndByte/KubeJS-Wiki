---
title: "Limit a numeric recipe component"
topic_id: core.server.numeric-range
kind: reference
folders:
  - server_scripts
---

In a script that defines a recipe component, use `Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')` to access the numeric factories. The first argument is the minimum and the second is the maximum.

| Factory | Number type |
| --- | --- |
| `intRange(2, 8)` | Integer |
| `longRange(2, 8)` | Long integer |
| `floatRange(2, 8)` | Single-precision decimal |
| `doubleRange(2, 8)` | Double-precision decimal |

Each component accepted 2 and 8, rejected 1 and 9, and preserved 5 through a JSON round trip. Changing one bound returned a new component and left the original range intact.

## Issues

> Calling `range(3, 6)` on an existing numeric component gave an ambiguous Java method error for all four types. Use the type-specific factory when defining the bounds.
