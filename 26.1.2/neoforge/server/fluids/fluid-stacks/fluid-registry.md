---
title: Inspect fluid registry keys
topic_id: core.server.fluid-registry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-registry.example
section: Server scripts
related:
  - core.server.fluid-format-missing
  - core.server.fluid-pattern
  - core.server.fluid-types
  - core.server.fluid-filter
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `mod` for the namespace, `idLocation` for the fluid ID, `key` for the entry and `registryId` for its registry.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create a water stack with an amount of 250.
	const water = Fluid.water(250)
	console.info(
		'fluid-registry ' +
			(water.mod +
				' ' +
				water.idLocation +
				' ' +
				water.key +
				' ' +
				water.registryId)
	)
})
```

## What it does

Prints the namespace, fluid ID, entry key and registry key. Water belongs to the `minecraft:fluid` registry.
