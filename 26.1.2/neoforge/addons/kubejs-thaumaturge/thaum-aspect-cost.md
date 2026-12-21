---
title: Combine two aspect costs
topic_id: addon.kubejs-thaumaturge.thaum-aspect-cost
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-aspect-cost.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Build a cost of three Aer and four Ignis.

## Syntax

Read the two aspect lists with `Essentia.itemContents`. Select the `add` overload that takes an `AspectList` before reading the combined size and total.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let aspectcostChecked = false

// Build a cost of three Aer and four Ignis.
PlayerEvents.tick(event => {
	if (aspectcostChecked) return
	aspectcostChecked = true
	// Get the aspect list from a temporary jar of Aer.
	// Stack, aspect, amount.
	const air = Essentia.itemContents(Essentia.fillItem(Item.of('thaumaturge:jar_normal'), 'thaumaturge:aer', 3).resultingStack())
	// Get a second list containing Ignis.
	// Stack, aspect, amount.
	const fire = Essentia.itemContents(Essentia.fillItem(Item.of('thaumaturge:jar_normal'), 'thaumaturge:ignis', 4).resultingStack())
	// Choose the overload that combines two aspect lists.
	const cost = air['add(com.leclowndu93150.thaumaturge.api.aspect.AspectList)'](fire)
	console.info('Combined cost ' + cost.size() + '/' + cost.totalAmount())
})
```

## What it does

The result contains two aspects totaling seven units. Neither temporary jar enters the inventory.

## Issues

> A direct call to add with a second aspect list was ambiguous in the tested version. The example specifies the Java parameter type to select the matching method.
