---
title: Change a jewelcrafting result
topic_id: addon.irons-jewelry-js.ironsjewelry-craft
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-craft.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Select the Gemset Ring pattern at a Jewelcrafting Station. Place four gold ingots in the first slot and one diamond in the second.

## Syntax

In `IronsJewelryEvents.craftResult`, match the pattern ID. Copy the original jewelry data with `JewelryData.set(ring, JewelryData.get(event.originalResult))` before assigning the new ring to `event.result`.

## Example

```javascript
// Give the Gemset Ring a custom name.
IronsJewelryEvents.craftResult(event => {
	if (String(event.patternId) !== 'irons_jewelry:gemset_ring') return

	// Access the mod's jewelry data helper.
	const JewelryData = Java.loadClass('io.redspace.ironsjewelry.core.data.JewelryData')
	// Create a named ring.
	// Item, count, components.
	const ring = Item.of('irons_jewelry:ring', 1, {
		'minecraft:custom_name': 'Sunrise Ring'
	})
	// Copy the original materials and pattern onto the named ring.
	// Stack, jewelry data.
	JewelryData.set(ring, JewelryData.get(event.originalResult))
	// Offer the valid ring in the output slot.
	event.result = ring
})
```

## What it does

The station offers a Sunrise Ring. The replacement keeps the Gemset Ring pattern and copies the original jewelry data. A diamond hoe cannot replace the ring here. The event accepted it, but the station cleared the result slot because the hoe lacked valid jewelry data.
