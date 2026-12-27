---
title: Set a painting title
topic_id: core.server.reg-painting-title
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-painting-title.example
section: Server scripts
related:
  - core.server.reg-painting-author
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

`event.create(id).size(width, height).assetId(id).title(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:painting_title'` | Registry name for the new entry. |
| `width` | `2` | Horizontal size of the area. |
| `height` | `2` | Vertical size of the area. |
| `assetId.id` | `'minecraft:fire'` | Identifies the asset used by this entry. |
| `text` | `Text.of('Fire')` | Text to display. |

`Registry.of(value).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:painting_variant'` | Registry to look up. |
| `key` | `'kubejs:painting_title'` | Selects the entry to read. |

`value.title().get()`

`title(text)` supplies the title. Check for a present title before calling `get()` on other variants.

## Example

```javascript
// Target the minecraft:painting_variant registry and use the callback to register entries.
ServerEvents.registry('minecraft:painting_variant', event => {
	// Register kubejs:painting_title with the settings below.
	event
		.create('kubejs:painting_title')
		// Width, height.
		.size(2, 2)
		.assetId('minecraft:fire')
		.title(Text.of('Fire'))
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the registered painting variant.
	const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_title')
	console.info('reg-painting-title ' + value.title().get().string)
})
```

For bold gold text with italics turned off, replace `Text.of('Fire')` with `Text.of('Fire').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Stores `Fire` as the painting title.
