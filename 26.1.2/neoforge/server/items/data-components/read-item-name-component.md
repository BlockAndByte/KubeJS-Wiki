---
title: Read a custom name component
topic_id: core.server.read-item-name-component
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-item-name-component.example
section: Server scripts
related:
  - core.server.data-component-read-patch
  - core.server.data-component-predicate
  - core.server.guide-parts-read
  - core.server.guide-parts-default
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click red concrete with an empty main hand and read the server log.

## Syntax

Call `get(nameType)` on the named stack. Reset a copy so that the original name survives.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:red_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Make a named tool when the player uses red concrete.
// Match minecraft:red_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:red_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get the vanilla component type for the custom name.
	const nameType = Java.loadClass('net.minecraft.core.component.DataComponents').CUSTOM_NAME
	// Create the tool with its name already attached.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:custom_name': { text: 'Garden' } })
	console.info('RESULT stackoverride.name ' + hoe.get(nameType).string)
	// Reset all components on a separate copy.
	const copy = hoe.copy()
	copy.resetComponents()
	console.info('RESULT stackoverride.removed ' + [copy.get(nameType) == null, hoe.hoverName.string].join('/'))
	// Put the original named tool in an empty main hand.
	if (event.player.mainHandItem.empty) event.player.mainHandItem = hoe
})
```

## What it does

The script reads the custom name Garden with `get()` and resets all components on a separate copy. The copy loses its custom name. The original keeps its name and goes into your empty hand. Resetting a stack discards other custom component changes too.

## Issues

> Calling `getComponentMap()`, `override()` or `remove()` on the tested stack triggered a Java method conflict. The example reads the name directly from the stack.
