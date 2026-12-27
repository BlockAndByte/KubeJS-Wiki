---
title: Register a configured feature
topic_id: core.server.register-a-configured-feature
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-a-configured-feature.example
section: Server scripts
related:
  - core.server.generate-a-recipe-from-data
  - core.server.generate-an-advancement
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:worldgen/configured_feature'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`event.createFromJson(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_stone_feature'` | Identifies the entry. |
| `data` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:simple_block',&#10;  config: {&#10;    to_place: {&#10;      type: 'minecraft:simple_state_provider',&#10;      state: { Name: 'minecraft:stone' }&#10;    }&#10;  }&#10;}</code></details> | Serialized definition to read when constructing the entry. |

`event.createFromJson('kubejs:audit_stone_feature', { type: 'minecraft:simple_block', config: { to_place: { type: 'minecraft:simple_state_provider', state: { Name: 'minecraft:stone' } } } })` ID, recipe data.

## Example

```javascript
// Target the minecraft:worldgen/configured_feature registry and use the callback to register entries.
ServerEvents.registry('minecraft:worldgen/configured_feature', event => {
	// Create from json using the values below.
	// ID, recipe data.
	event.createFromJson('kubejs:audit_stone_feature', {
		type: 'minecraft:simple_block',
		config: {
			to_place: {
				type: 'minecraft:simple_state_provider',
				state: { Name: 'minecraft:stone' }
			}
		}
	})
})
```

## What it does

Registers `kubejs:audit_stone_feature`. Calling the loaded feature places stone.

Calling the feature tests placement at a chosen position. Natural generation also depends on placement rules and biome selection. This check did not sample newly generated terrain.
