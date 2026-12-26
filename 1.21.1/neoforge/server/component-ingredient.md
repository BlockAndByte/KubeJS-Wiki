---
title: "Match an ingredient by its components"
topic_id: core.server.component-ingredient
kind: reference
folders:
  - server_scripts
---

Use `Ingredient.withData` to match an item and its component values. The optional third argument controls whether extra components are allowed.

## Syntax

`Ingredient.withData(base, data, strict)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `base` | `'minecraft:stick'` | The item to match. |
| `data` | `{ 'minecraft:custom_name': 'Twig' }` | Require the name Twig. |
| `strict` | `true` or `false` | `true` rejects extra components. `false` allows them. |

A stick named Twig matched with two arguments. An unnamed stick did not. Adding lore to the named stick made it fail with `true` and pass with `false`.
