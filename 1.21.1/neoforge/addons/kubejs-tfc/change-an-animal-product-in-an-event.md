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

Use a familiar adult TFC cow that is ready to give milk. Right-click it with an empty bucket. The event receives milk as a fluid before the container is filled.

## Syntax

`TFCEvents.animalProduct(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Handles the animal product before delivery. |

`event.isItemProduct()` returns `false` for milking. Read and replace `event.fluidProduct` on this path. For products delivered as items, check for `true` and use `event.itemProduct`.

`Fluid.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Selects the replacement fluid. |
| `amount` | `milk.amount` | Preserves the original volume in millibuckets. |

## Example

```javascript
// Replace the milk fluid before it enters the player's container.
TFCEvents.animalProduct(event => {
	if (event.animal.type != 'tfc:cow' || event.isItemProduct()) return
	const milk = event.fluidProduct
	if (milk.id !== 'minecraft:milk') return
	// Keep the product amount and change the fluid to water.
	event.fluidProduct = Fluid.of('minecraft:water', milk.amount)
})
```

## What it does

With TerraFirmaCraft 4.2.17 and KubeJS TFC 2.1.0, the wooden bucket held 1,000 mB of water and the vanilla bucket became `minecraft:water_bucket`. The previous check for a milk bucket item missed both interactions. With that check, the wooden bucket held milk and the vanilla bucket became `minecraft:milk_bucket`.
