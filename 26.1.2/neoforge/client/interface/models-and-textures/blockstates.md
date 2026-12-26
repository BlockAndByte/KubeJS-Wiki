---
title: Generate blockstates
topic_id: core.client.blockstates
kind: guide
folders:
  - client_scripts
examples:
  - core.client.blockstates.example
section: Client scripts
related:
  - core.client.item-definition
  - core.client.item-model
  - core.client.item-textures
  - core.startup.model-properties
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`state.simpleVariant(key, model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `''` | Key to look up or store. |
| `model` | `'minecraft:block/stone'` | Model resource to use. |

`state.part(condition, model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `condition` | `''` | Condition required for the action. |
| `model` | `'minecraft:block/stone'` | Model resource to use. |

`ClientEvents.generateAssets(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ClientEvents.generateAssets` fires. |

`state.simpleVariant(key, model)` uses an empty key for the default variant. `state.part(condition, model)` uses an empty condition for the unconditional part.

## Example

```javascript
// Handle ClientEvents.generateAssets with the callback below.
// Phase, generation callback.
ClientEvents.generateAssets('after_mods', event => {
	// Block state using the values below.
	// event.blockState: ID, builder callback. state.simpleVariant: key, model.
	event.blockState('example:stone', state => state.simpleVariant('', 'minecraft:block/stone'))
	// Multipart state using the values below.
	// event.multipartState: ID, builder callback. state.part: condition, model.
	event.multipartState('example:stone_parts', state => state.part('', 'minecraft:block/stone'))
})
```

## What it does

Creates `blockstates/stone.json` with one default variant and `blockstates/stone_parts.json` with one unconditional multipart entry. Both use the vanilla stone model. This generates a resource without registering new content.
