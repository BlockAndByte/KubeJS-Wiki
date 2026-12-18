---
layout: wiki
title: "Copy a fluid stack with a different amount"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click tuff with your main hand and check the server log.

```javascript
// Run the example when a player right-clicks tuff.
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
