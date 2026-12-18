---
title: Read a fluid holder
topic_id: core.server.fluid-holder
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-holder.example
section: Server scripts
related:
  - core.server.fluid-format-string
  - core.server.fluid-parse-units
  - core.server.fluid-format-read
  - core.server.fluid-format-decode
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the water result in water.
	const water = Fluid.water(250)
	console.info(
		'fluid-holder ' +
			(water.registry.getKey(water.fluid) +
				' ' +
				water.asHolder().value() +
				' ' +
				Fluid.empty.empty)
	)
})
```

## What it does

Both lookups identify water. `Fluid.getEmpty()` returns an empty stack.
