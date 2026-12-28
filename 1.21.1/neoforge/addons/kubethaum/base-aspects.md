---
title: "Assign base aspects to an item"
topic_id: addon.kubethaum.base-aspects
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.base-aspects.example1
---

Assign seven Aer to a barrier using the base aspects data map.

Save this in `kubejs/server_scripts/base-aspects.js`. Open a test world to load it.

## Syntax

`ThaumData.add(event, map, item, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running after mod data loads. |
| `map` | `'base_aspects'` | Thaumaturge data map to edit. |
| `item` | `'minecraft:barrier'` | Item ID. |
| `data` | `aspects` | List of aspects and their amounts. |

## Example

```javascript
// Run after the mod supplies its data.
ServerEvents.generateData('after_mods', event => {
  let aspects = [{ aspect: 'thaumaturge:aer', amount: 7 }]
  // Add a direct item entry for the barrier.
  ThaumData.add(event, 'base_aspects', 'minecraft:barrier', aspects)
})
```

## What it does

The server loaded one aspect with seven units for the barrier. Coal retained its two original aspects.
