---
title: Compare an item stack with an ID or another stack
topic_id: core.server.stack-compare-values
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-compare-values.example
section: Server scripts
related:
  - core.server.stack-find-string
  - core.server.stack-styled-lore
  - core.server.stack-ingredient
  - core.server.stack-count
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click white concrete with an empty main hand. Read the comparisons in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:white_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run these checks when a player uses white concrete.
// Match minecraft:white_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:white_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Make two stacks of the same item with different counts.
	const one = Item.of('minecraft:stick')
	// Compare a stack of three sticks with a single stick.
	const three = Item.of('3x minecraft:stick')
	// Give a separate stick a custom name.
	// Item ID, component values.
	const named = Item.of('minecraft:stick', { 'minecraft:custom_name': { text: 'Twig' } })
	console.info('RESULT stackcompare.ids ' + [three == 'stick', named == 'minecraft:stick', one == 'minecraft:apple'].join('/'))
	console.info('RESULT stackcompare.stacks ' + [one == three, one == named, one == one.idLocation].join('/'))
	console.info('RESULT stackcompare.empty ' + [Item.empty == 'minecraft:air', one == Item.empty].join('/'))
	// Put the larger stack in an empty main hand.
	if (event.player.mainHandItem.empty) event.player.mainHandItem = three
})
```

## What it does

The `==` operator matches three sticks against the short ID `stick` and a renamed stick against `minecraft:stick`. Comparing two stacks ignores count but distinguishes the custom name. The empty stack matches `minecraft:air`. The example gives you three sticks if your main hand is empty.
