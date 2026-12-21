---
title: Find the highest populated item tint layer
topic_id: core.server.inspect-tint-layers
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inspect-tint-layers.example
section: Server scripts
related:
  - core.server.stack-amount
  - core.server.stack-dye
  - core.server.stack-hide-tooltip
  - core.server.stack-hide-additional
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`getColor(stack, index)` checks a specific layer. Compare the highest populated index with the gaps in the array.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the tint function class.
	const Tint = Java.loadClass('dev.latvian.mods.kubejs.item.ItemTintFunction')
	// Use a diamond hoe for lookups.
	const stack = Item.of('minecraft:diamond_hoe')
	// Create a single white tint.
	const plain = Tint.wrap(0xffffff)
	// Leave two gaps in the layer list.
	const mapped = Tint.wrap([0xffffff,null,0xffffff,null])
	// Create an empty mapping for comparison.
	const empty = Tint.wrap([])
	console.info('RESULT tintindex.max ' + [plain.maxTintIndex,mapped.maxTintIndex,empty.maxTintIndex].join('/'))
	// Stack, tint index.
	console.info('RESULT tintindex.layers ' + [-1,0,1,2,3].map(i => mapped.getColor(stack,i) == null ? 0 : 1).join(''))
	// Stack, tint index.
	console.info('RESULT tintindex.missing ' + [Tint.wrap(null) == null,empty.getColor(stack,0) == null,Tint.wrap(plain) === plain].join('/'))
	// Check the special case of numeric zero.
	const zero = Tint.wrap(0)
	// Stack, tint index.
	console.info('RESULT tintindex.zero ' + (zero.getColor(stack,0) == null))
})
```

## What it does

The highest populated layer is 2. Layers 0 and 2 return a color. The gaps and negative index return null. An empty mapping reports a maximum of 0 but has no color there. Numeric zero also returns null.
