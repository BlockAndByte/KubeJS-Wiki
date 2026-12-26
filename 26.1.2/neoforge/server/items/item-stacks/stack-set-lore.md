---
title: Set item lore
topic_id: core.server.stack-set-lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-set-lore.example
section: Server scripts
related:
  - core.server.stack-rocket
  - core.server.stack-damage
  - core.server.stack-rarity
  - core.server.stack-lock
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`stack.toItemString()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:lore': [{ text: 'Garden' }]
	})
	console.info('stack-set-lore ' + stack.toItemString())
})
```

## What it does

Adds one line of lore reading `Garden`.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setLore([Text.of('Garden')])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
