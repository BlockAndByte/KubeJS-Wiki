---
title: Reuse a vanilla painting asset
topic_id: core.server.reg-painting-asset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-painting-asset.example
section: Server scripts
related:
  - core.server.reg-painting-author
  - core.server.reg-painting-title
  - core.server.reg-painting-size
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:painting_variant'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`event.create(id).size(width, height).assetId(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:painting_asset'` | Registry name for the new entry. |
| `width` | `2` | Horizontal size of the area. |
| `height` | `2` | Vertical size of the area. |
| `assetId.id` | `'minecraft:fire'` | Identifies the asset used by this entry. |

`value.assetId()`

`assetId(id)` selects the artwork separately from the ID of the new variant.

## Example

```javascript
// Target the minecraft:painting_variant registry and use the callback to register entries.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_asset with the settings below.
	// Width, height.
	event.create('kubejs:painting_asset').size(2, 2).assetId('minecraft:fire')
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered painting variant.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_asset')
	console.info('reg-painting-asset ' + value.assetId())
})
```

## What it does

Sets the registered painting’s asset ID to `minecraft:fire`. This does not add it to a placement tag.
