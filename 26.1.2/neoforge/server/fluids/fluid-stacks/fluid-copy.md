---
title: Copy a fluid stack
topic_id: core.server.fluid-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-copy.example
section: Server scripts
related:
  - core.server.fluid-format-short
  - core.server.compare-fluid-stacks
  - core.server.fluid-copy-amount
  - core.server.fluid-format-missing
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`water.copy(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `500` | Quantity to apply. |

`stack.copy(amount)` returns a new stack with the requested amount in millibuckets.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create a water stack with an amount of 250.
	const water = Fluid.water(250)
	// Copy the water stack with an amount of 500.
	const copy = water.copy(500)
	console.info('fluid-copy ' + (water.getAmount() + ' ' + copy.getAmount() + ' ' + copy.id))
})
```

## What it does

Copies a 250 mB water stack into a 500 mB stack. The original stays at 250 mB.
