---
title: "Choose a berry bush product"
topic_id: addon.kubejs-tfc.choose-a-berry-bush-product
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.choose-a-berry-bush-product.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_choose-a-berry-bush-product.js`. Restart Minecraft.

## Syntax

`bush.withProduct(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:sweet_berries'` | Item or stack to use. |

`bush.lifecycle(month, state)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `month` | `'may'` | Month to which this lifecycle state applies. |
| `state` | `'flowering'` | Growth state used during the selected month. |

Also install the [matching climate script](set-the-climate-for-the-sweet-bush.md) before starting the game. `withProduct(item)` uses an existing item. `lifecycle(month, state)` assigns a seasonal state for one month.

## Example

```javascript
// Set a product and seasonal states for a stationary berry bush.
StartupEvents.registry('block', event => {
	// Name the bush and choose the stationary TFC builder.
	const bush = event.create('kubejs:sweet_bush', 'tfc:stationary_berry_bush')
	bush.withProduct('minecraft:sweet_berries')
	// Set the month and the expected flowering state.
	bush.lifecycle('may', 'flowering')
	// Set the month and the expected fruiting state.
	bush.lifecycle('june', 'fruiting')
})
```

## What it does

The bush returned sweet berries from its product lookup. The monthly settings registered, but the test did not advance the calendar through May and June.
