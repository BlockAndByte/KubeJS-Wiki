---
title: Reset the components of an item stack
topic_id: core.server.stack-reset-components
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-reset-components.example
section: Server scripts
related:
  - core.server.guide-parts-default
  - core.server.data-component-info
  - core.server.data-component-type
  - core.server.data-component-map-text
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click orange concrete with an empty main hand. The example creates a test hoe and a separate copy.

## Syntax

`resetComponents()` discards all component overrides on the receiving stack. Make a copy first if you need to keep the edited values.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:orange_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`hoe.resetComponents()`

## Example

```javascript
// Run these checks when a player uses orange concrete.
// Match minecraft:orange_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:orange_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Make a test stack with a custom name and damage.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:custom_name': { text: 'Garden' }, 'minecraft:damage': 7 })
	// Keep a separate copy to compare after the reset.
	const copy = hoe.copy()
	console.info('RESULT stackreset.before ' + [hoe.hoverName.string, hoe.damageValue].join('/'))
	hoe.resetComponents()
	console.info('RESULT stackreset.after ' + [hoe.damageValue, hoe.equalsIgnoringCount(Item.of('minecraft:diamond_hoe'))].join('/'))
	console.info('RESULT stackreset.copy ' + [copy.hoverName.string, copy.damageValue].join('/'))
	// Put the reset hoe in an empty main hand.
	if (event.player.mainHandItem.empty) event.player.mainHandItem = hoe
})
```

## What it does

Calling `resetComponents()` on the hoe clears its custom name and restores its default damage value of zero. The copy keeps the name Garden and seven points of damage. The original, reset hoe goes into your empty main hand.
