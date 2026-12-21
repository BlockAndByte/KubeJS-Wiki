---
title: Choose inscriber input positions
topic_id: addon.appliedjs.appliedjs-slots
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-slots.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use Applied Energistics 2 to inspect how the two input form assigns slots.

## Syntax

`InscriberRecipe.inputs(middle, bottom)` leaves the top slot empty. The [SchemaJS component](../schema-js/schemajs-inscriber-slots.md) places two inputs differently.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Put a stick in the middle and an apple in the bottom slot.
	// Middle, bottom.
	const pressSlots = InscriberRecipe.inputs('minecraft:stick', 'minecraft:apple')
	console.info('Inscriber slots ' + [pressSlots.top().present, pressSlots.middle().test(Item.of('minecraft:stick')), pressSlots.bottom().present].join('/'))
})
```

## What it does

The top slot is empty. The middle accepts a stick and the bottom is occupied. This only builds the input description.

One input occupies the middle slot. Two inputs occupy the middle and bottom. With three arguments, the order is top, middle, bottom. Pass `null` for the first and third arguments to leave the outer slots empty.
