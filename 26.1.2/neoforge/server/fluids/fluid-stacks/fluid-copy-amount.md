---
title: Copy a fluid stack with a different amount
topic_id: core.server.fluid-copy-amount
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-copy-amount.example
section: Server scripts
related:
  - core.server.compare-fluid-stacks
  - core.server.fluid-copy
  - core.server.fluid-format-missing
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`stack.copy(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `50` | Quantity to apply. |

`raw.copy(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `50` | Quantity to apply. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`stack.copy(amount)` makes a stack with its own quantity. The underlying `stack.fluid` represents the fluid type.

`stack.copy(50)` Copy 50 units into a separate stack.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Start with 375 units of water.
	const stack = Fluid.water(375)
	// Get the underlying fluid type.
	const raw = stack.fluid
	// Copy 50 units into a separate stack.
	const sized = stack.copy(50)
	console.info('RESULT fluidraw.copy ' + [sized.getAmount(),sized === stack,stack.getAmount(),sized.fluid === raw].join('/'))
	console.info('RESULT fluidraw.rawcopy ' + [raw.copy(50) === raw,raw.amount].join('/'))
	sized.setAmount(23)
	console.info('RESULT fluidraw.after ' + [sized.getAmount(),stack.getAmount()].join('/'))
})
```

## What it does

Changing the copy to 23 leaves the original at 375. The underlying fluid type reports 1000 even after `copy(50)`. Use a stack to represent a specific amount. Two water stacks can compare equal with `===` even when their amounts differ.
