---
title: "Replace the base aspects of flint"
topic_id: addon.kubethaum.replace-aspects
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.replace-aspects.example1
---

Give flint a new base aspect list.

Save this in `kubejs/server_scripts/replace-aspects.js`. Open a test world to load it.

## Syntax

`ThaumData.replace(event, map, item, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running after mod data loads. |
| `map` | `'base_aspects'` | Thaumaturge data map to edit. |
| `item` | `'minecraft:flint'` | Item ID. |
| `data` | `aspects` | List of aspects and their amounts. |

## Example

```javascript
// Run after the mod supplies its data.
ServerEvents.generateData('after_mods', event => {
  let aspects = [{ aspect: 'thaumaturge:ignis', amount: 4 }]
  // Replace the entire list for flint.
  ThaumData.replace(event, 'base_aspects', 'minecraft:flint', aspects)
})
```

## What it does

The map contained four Ignis for flint. Its original Terra and Instrumentum values were absent.
