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
  - core.server.validate-painting-size
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`title(text)` supplies the title. Check for a present title before calling `get()` on other variants.

`ServerEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'minecraft:painting_variant'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ServerEvents.registry` fires. |

`value.title()`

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

## What it does

Stores `Fire` as the painting title.
