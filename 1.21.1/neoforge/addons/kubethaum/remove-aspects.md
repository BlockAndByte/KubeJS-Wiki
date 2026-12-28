---
title: "Remove the base aspect entry for sticks"
topic_id: addon.kubethaum.remove-aspects
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.remove-aspects.example1
---

Remove the direct Herba assignment from sticks.

Save this in `kubejs/server_scripts/remove-aspects.js`. Open a test world to load it.

## Syntax

`ThaumData.remove(event, map, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running after mod data loads. |
| `map` | `'base_aspects'` | Thaumaturge data map to edit. |
| `item` | `'minecraft:stick'` | Item ID. |

## Example

```javascript
// Run after the mod supplies its data.
ServerEvents.generateData('after_mods', event => {
  // Remove the direct mapping for sticks.
  ThaumData.remove(event, 'base_aspects', 'minecraft:stick')
})
```

## What it does

The loaded base aspects map had no stick entry. This checks the direct assignment only. Other sources can contribute to scanning results.
