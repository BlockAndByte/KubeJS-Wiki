---
title: Set item rarity
topic_id: core.server.stack-rarity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-rarity.example
section: Server scripts
related:
  - core.server.stack-damage
  - core.server.stack-set-lore
  - core.server.stack-lock
  - core.server.stack-potion
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(id, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Identifier of the item. |
| `components` | `{ 'minecraft:rarity': 'epic' }` | Components to add to the new stack. |

Set `minecraft:rarity` in the second argument of `Item.of(id, components)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:rarity': 'epic'
	})
	console.info('stack-rarity ' + stack.toItemString())
})
```

## What it does

Sets the hoe’s rarity to `epic`.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setRarity('epic')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
