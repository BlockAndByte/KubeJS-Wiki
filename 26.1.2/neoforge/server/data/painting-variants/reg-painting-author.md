---
title: Set a painting author
topic_id: core.server.reg-painting-author
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-painting-author.example
section: Server scripts
related:
  - core.server.reg-painting-title
  - core.server.reg-painting-size
  - core.server.reg-painting-asset
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:painting_variant'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`event.create(id).size(width, height).assetId(id).author(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:painting_author'` | Registry name for the new entry. |
| `width` | `2` | Horizontal size of the area. |
| `height` | `2` | Vertical size of the area. |
| `assetId.id` | `'minecraft:fire'` | Identifies the asset used by this entry. |
| `text` | `Text.of('Example Artist')` | Text to display. |

`value.author().get()`

`author(text)` attaches an author. The example can unwrap the optional author because it sets one first.

## Example

```javascript
// Target the minecraft:painting_variant registry and use the callback to register entries.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_author with the settings below.
	event
		.create('kubejs:painting_author')
		// Width, height.
		.size(2, 2)
		.assetId('minecraft:fire')
		.author(Text.of('Example Artist'))
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered painting variant.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_author')
	console.info('reg-painting-author ' + value.author().get().string)
})
```

For bold gold text with italics turned off, replace `Text.of('Example Artist')` with `Text.of('Example Artist').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Sets the author field to the example text `Example Artist`.
