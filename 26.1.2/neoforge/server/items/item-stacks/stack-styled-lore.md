---
title: Color a line of lore
topic_id: core.server.stack-styled-lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-styled-lore.example
section: Server scripts
related:
  - core.server.stack-exists
  - core.server.stack-find-string
  - core.server.stack-compare-values
  - core.server.stack-ingredient
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:lore': [{ text: 'Garden', color: 'gold' }] }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:lore': [{ text: 'Garden', color: 'gold' }]
	})
	console.info('stack-styled-lore ' + stack.toItemString())
})
```

## What it does

Stores `Garden` with the gold color `#FFAA00`.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setLore([Text.of('Garden')], [Text.of('Garden').gold()])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
