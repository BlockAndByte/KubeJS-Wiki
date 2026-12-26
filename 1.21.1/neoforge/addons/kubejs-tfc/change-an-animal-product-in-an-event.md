---
title: "Change an animal product in an event"
topic_id: addon.kubejs-tfc.change-an-animal-product-in-an-event
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.change-an-animal-product-in-an-event.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_change-an-animal-product-in-an-event.js`. Restart Minecraft.

## Syntax

`event.isItemProduct()`

Distinguishes item products from fluids. Set `event.itemProduct` to change the item.

## Example

```javascript
// Adjust the product when a cow produces a milk bucket.
TFCEvents.animalProduct(event => {
	if (event.animal.type != 'tfc:cow' || !event.isItemProduct()) return
	if (event.itemProduct.id != 'minecraft:milk_bucket') return
	event.itemProduct = Item.of('minecraft:water_bucket')
})
```

## What it does

For a simulated cow product event the milk bucket became a water bucket. A separate fluid event retained the fluid form. Natural milking and inventory delivery were not checked.
