---
title: Generate a loot table
topic_id: core.server.generate-a-loot-table
kind: guide
folders:
  - server_scripts
examples:
  - core.server.generate-a-loot-table.example
section: Server scripts
related:
  - core.server.generate-a-recipe-from-data
  - core.server.generate-an-advancement
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.json(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:loot_table/audit_torch'` | Resource identifier that determines where the JSON is written. |
| `data` | `{ type: 'minecraft:generic', pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'minecraft:torch' }] }] }` | JSON contents of the resource. |

`event.json('kubejs:loot_table/audit_torch', { type: 'minecraft:generic', pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'minecraft:torch' }] }] })` ID, data.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:loot_table/audit_torch', {
		type: 'minecraft:generic',
		pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'minecraft:torch' }] }]
	})
})
```

## What it does

Loads a loot table that rolls exactly one torch.
