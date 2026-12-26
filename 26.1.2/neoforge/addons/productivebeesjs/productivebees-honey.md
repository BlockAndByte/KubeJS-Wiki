---
title: Increase honey from a centrifuge
topic_id: addon.productivebeesjs.productivebees-honey
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-honey.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Process a vanilla honeycomb in a standard centrifuge with this server script installed.

## Syntax

`ProductiveBeesEvents.centrifugeComplete(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ProductiveBeesEvents.centrifugeComplete` fires. |

`Fluid.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'productivebees:honey'` | Fluid to put in the stack. |
| `amount` | `200` | Volume in millibuckets. |

Set `event.fluidOutput` in `ProductiveBeesEvents.centrifugeComplete`. Pass the honey fluid ID and amount to `Fluid.of`.

## Example

```javascript
// Change the amount of honey from processing a vanilla honeycomb.
ProductiveBeesEvents.centrifugeComplete(event => {
	// Leave the wax output and other recipes alone.
	if (String(event.recipeId) === 'productivebees:centrifuge/honeycomb') {
		// Fluid ID, amount in mB.
		event.fluidOutput = Fluid.of('productivebees:honey', 200)
	}
})
```

## What it does

The machine consumed the honeycomb, produced wax and put 200 units of honey into the tank. The original recipe specifies 100 units.
