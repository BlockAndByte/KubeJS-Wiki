---
title: "Read a villager offer"
topic_id: addon.morejs.read-a-villager-offer
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.read-a-villager-offer.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_read-a-villager-offer.js`. Restart Minecraft.

## Syntax

`firstCost` and `secondCost` describe the payments. `output` is the stack the villager supplies.

## Example

```javascript
// Build a sample villager offer without changing a villager.
function sampleOffer() {
	// Load the vanilla merchant offer class.
	const Offer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
	// Load the class for an item cost.
	const Cost = Java.loadClass('net.minecraft.world.item.trading.ItemCost')
	// Make the payment one emerald.
	const price = new Cost(Item.of('minecraft:emerald').item)
	// Set the cost, three loaves of bread, maximum uses, experience and price multiplier.
	return new Offer(price, Item.of('minecraft:bread', 3), 16, 2, 0.05)
}

// Read the offer with MoreJS after loading.
ServerEvents.loaded(event => {
	// Create the sample offer.
	const offer = sampleOffer()
	console.info('Trade output: ' + offer.output.id)
})
```

## What it does

The offer required one emerald and had no second payment. Its output was bread. The offer was constructed in memory.
