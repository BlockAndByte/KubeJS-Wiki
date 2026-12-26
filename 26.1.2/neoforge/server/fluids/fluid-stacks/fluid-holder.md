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
  - core.server.fluid-format-decode
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`water.registry.getKey(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `water.fluid` | Name used to identify the entry. |

`water.asHolder().value()`

`water.registry.getKey(water.fluid)` looks up the registry ID. `water.asHolder().value()` reads the held fluid.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create a water stack with an amount of 250.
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

Both lookups identify water. `Fluid.empty` returns an empty stack.
