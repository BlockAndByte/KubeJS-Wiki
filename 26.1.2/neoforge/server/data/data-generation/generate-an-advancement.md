---
title: Generate an advancement
topic_id: core.server.generate-an-advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.generate-an-advancement.example
section: Server scripts
related:
  - core.server.generate-a-loot-table
  - core.server.generate-a-recipe-from-data
  - core.server.register-a-configured-feature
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
| `id` | `'kubejs:advancement/audit_torch'` | Resource identifier that determines where the JSON is written. |
| `data` | `{ criteria: { script: { trigger: 'minecraft:impossible' } } }` | JSON contents of the resource. |

`event.json('kubejs:advancement/audit_torch', { criteria: { script: { trigger: 'minecraft:impossible' } } })` ID, data.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:advancement/audit_torch', {
		criteria: { script: { trigger: 'minecraft:impossible' } }
	})
})
```

## What it does

Loads an advancement with an impossible trigger and a criterion named script.
