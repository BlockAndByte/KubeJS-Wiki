---
layout: wiki
title: "Measure water and lava stacks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'fluid-amounts ' +
			[
				Fluid.water(),
				Fluid.lava(),
				Fluid.water(250),
				Fluid.lava(500),
				Fluid.of('minecraft:water'),
				Fluid.of('minecraft:lava', 100)
			]
				.map(f => f.getId() + '=' + f.getAmount())
				.join(', ')
	)
})
```

## What it does

The default water and lava stacks contain 1,000 mB each. Pass an amount to either shortcut or to `Fluid.of` to change it.
