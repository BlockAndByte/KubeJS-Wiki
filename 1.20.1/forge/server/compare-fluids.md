---
title: "Compare fluid quantities"
topic_id: core.server.compare-fluids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-fluids.example1
---

Look for `CORE1201 compare-fluids` in the log.

Save this in `kubejs/server_scripts/compare-fluids.js`. Start the server.

```javascript
// Compare fluid quantities.
ServerEvents.loaded(event => {
	const water = Fluid.water()
	const small = Fluid.water(250)
	// Pass the fluid and amount in millibuckets.
	const tagged = Fluid.of('minecraft:water', 500, { test: 7 })
	console.info(
		'CORE1201 compare-fluids compare ' +
			[
				water.equals(small),
				water.strongEquals(small),
				water.matches(small),
				water.matches(tagged),
				water.strongEquals(water.copy())
			].join('/') +
			' END'
	)
})
```

## What it does

Water stacks of 250 and 1,000 mB matched with `equals` and `matches`. Calling `strongEquals` distinguished the amounts and accepted an identical copy. Different NBT prevented a match. Both `FluidLike.of()` and `ReplacementMatch.of()` retained the original water stack.
