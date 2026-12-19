---
title: "Set a fluid chance"
topic_id: core.server.fluid-chance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-chance.example1
---

Look for `CORE1201 fluid-chance` in the log.

Save this in `kubejs/server_scripts/fluid-chance.js`. Start the server.

```javascript
// Set a fluid chance.
ServerEvents.loaded(event => {
	const small = Fluid.water(250)
	const c = small.withChance(0.25)
	console.info(
		'CORE1201 fluid-chance chance ' +
			[small.hasChance(), c.hasChance(), c.chance, c.amount].join('/') +
			' END'
	)
})
```

## What it does

Calling `withChance(0.25)` on 250 mB of water returned a stack with the same amount and a chance of 0.25. The original still reported no chance.
