---
title: "Compare fluid quantities"
topic_id: core.server.compare-fluids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-fluids.example1
---

Look for `compare-fluids` in the log.

Save this in `kubejs/server_scripts/compare-fluids.js`. Start the server.

## Syntax

`water.strongEquals(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `small` | Second value to compare. |

`water.strongEquals(other)` compares stacks including quantity. Compare the results of `equals` and `matches` for the smaller sample.

## Example

```javascript
// Compare fluid quantities.
ServerEvents.loaded(event => {
	// Prepare one bucket of water.
	const water = Fluid.water()
	// Use a quarter bucket for comparison.
	const small = Fluid.water(250)
	// Pass the fluid and amount in millibuckets.
	const tagged = Fluid.of('minecraft:water', 500, { test: 7 })
	console.info(
		'compare-fluids compare ' +
			[
				water.equals(small),
				water.strongEquals(small),
				water.matches(small),
				water.matches(tagged),
				water.strongEquals(water.copy())
			].join('/')
	)
})
```

## What it does

Water stacks of 250 and 1,000 mB matched with `equals` and `matches`. Calling `strongEquals` distinguished the amounts and accepted an identical copy. Different NBT prevented a match. Both `FluidLike.of()` and `ReplacementMatch.of()` retained the original water stack.
