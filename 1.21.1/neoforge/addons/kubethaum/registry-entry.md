---
title: "Load a research entry from JSON"
topic_id: addon.kubethaum.registry-entry
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.registry-entry.example1
---

Use an object when you already have the fields of a research entry.

Save this in `kubejs/server_scripts/registry-entry.js`. Open a test world to load it.

## Syntax

`ThaumData.registry(event, registry, id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running after mod data loads. |
| `registry` | `'research_entry'` | Thaumaturge registry to populate. |
| `id` | `'kubejs:stone_notes'` | ID of the new registry entry. |
| `data` | `entry` | Research entry object defined in the example. |

## Example

```javascript
// Run after the mod supplies its data.
ServerEvents.generateData('after_mods', event => {
  let entry = {
    category: 'thaumaturge:alchemy',
    name: 'Stone Notes',
    column: 8,
    row: 8,
    icons: ['minecraft:stone'],
    stages: [{ text: 'Inspect a stone.' }]
  }
  // Write a new entry to the research registry.
  ThaumData.registry(event, 'research_entry', 'kubejs:stone_notes', entry)
})
```

## What it does

The registry contained Stone Notes at column 8 and row 8 with one stage.
