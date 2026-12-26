---
title: Generate a recipe from data
topic_id: core.server.generate-a-recipe-from-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.generate-a-recipe-from-data.example
section: Server scripts
related:
  - core.server.generate-a-loot-table
  - core.server.generate-an-advancement
  - core.server.register-a-configured-feature
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `ServerEvents.generateData` and `event.json()` to generate a recipe resource. This example uses the vanilla coal-and-stick torch pattern under its own recipe ID.

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.json(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:recipe/generated_torch'` | Resource identifier that determines where the JSON is written. |
| `data` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:crafting_shaped',&#10;  pattern: ['C', 'S'],&#10;  key: { C: 'minecraft:coal', S: 'minecraft:stick' },&#10;  result: { id: 'minecraft:torch', count: 4 }&#10;}</code></details> | JSON contents of the resource. |

`event.json('kubejs:recipe/generated_torch', { type: 'minecraft:crafting_shaped', pattern: ['C', 'S'], key: { C: 'minecraft:coal', S: 'minecraft:stick' }, result: { id: 'minecraft:torch', count: 4 } })` ID, data.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:recipe/generated_torch', {
		type: 'minecraft:crafting_shaped',
		pattern: ['C', 'S'],
		key: { C: 'minecraft:coal', S: 'minecraft:stick' },
		result: { id: 'minecraft:torch', count: 4 }
	})
})
```

## What it does

Adds a recipe that crafts four torches from coal above a stick.

[Compare modifiers by recipe type](../../recipes/modifiers/recipe-modifier-guide.md)
