---
title: Dye a leather chestplate
topic_id: core.server.stack-dye
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-dye.example
section: Server scripts
related:
  - core.server.stack-sized
  - core.server.stack-amount
  - core.server.inspect-tint-layers
  - core.server.stack-hide-tooltip
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:leather_chestplate'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:dyed_color': 0x12ab34 }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:leather_chestplate', {
		'minecraft:dyed_color': 0x12ab34
	})
	console.info('stack-dye ' + stack.toItemString())
})
```

## What it does

Stores the color `#12AB34` as the integer `1223476` on a leather chestplate.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setDyedColor(0x12AB34)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
