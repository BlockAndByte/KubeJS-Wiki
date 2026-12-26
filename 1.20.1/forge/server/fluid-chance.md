---
title: "Set a fluid chance"
topic_id: core.server.fluid-chance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-chance.example1
---

Look for `fluid-chance` in the log.

Save this in `kubejs/server_scripts/fluid-chance.js`. Start the server.

## Syntax

`small.withChance(chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `chance` | `0.25` | Probability that this entry is selected. |

`stack.withChance(chance)` attaches a fractional chance to the returned stack. This example reads metadata without rolling a random outcome.

## Example

```javascript
// Set a fluid chance.
ServerEvents.loaded(event => {
	// Start with a quarter bucket.
	const small = Fluid.water(250)
	// Set a one-in-four chance on the returned stack.
	const c = small.withChance(0.25)
	console.info(
		'fluid-chance chance ' +
			[small.hasChance(), c.hasChance(), c.chance, c.amount].join('/')
	)
})
```

## What it does

Calling `withChance(0.25)` on 250 mB of water returned a stack with the same amount and a chance of 0.25. The original still reported no chance.
