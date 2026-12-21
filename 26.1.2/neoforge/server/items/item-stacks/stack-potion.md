---
title: Store a swiftness potion
topic_id: core.server.stack-potion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-potion.example
section: Server scripts
related:
  - core.server.stack-rarity
  - core.server.stack-lock
  - core.server.stack-state
  - core.server.stack-custom-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:potion'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:potion_contents': { potion: 'minecraft:swiftness' } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:potion', {
		'minecraft:potion_contents': { potion: 'minecraft:swiftness' }
	})
	console.info('stack-potion ' + stack.toItemString())
})
```

## What it does

Sets the potion ID to `minecraft:swiftness`.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setPotionId('minecraft:swiftness')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
