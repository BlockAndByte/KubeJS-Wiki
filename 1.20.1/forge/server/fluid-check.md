---
title: "Look up a fluid"
topic_id: core.server.fluid-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-check.example1
---

Look for `fluid-check` in the log.

Save this in `kubejs/server_scripts/fluid-check.js`. Start the server.

## Syntax

`Fluid.exists(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifies the entry. |

`Fluid.exists(id)` checks registration by fluid ID.

## Example

```javascript
// Look up a fluid.
ServerEvents.loaded(event => {
	// Prepare a known fluid for the ID checks.
	const water = Fluid.water()
	console.info(
		'fluid-check id ' +
			[
				water.id,
				Fluid.getId(Fluid.getType('minecraft:lava')),
				Fluid.of('minecraft:lava').id
			].join('/')
	)
	console.info(
		'fluid-check exists ' +
			[
				Fluid.exists('minecraft:water'),
				Fluid.exists('kubejs:absent'),
				Fluid.types.contains('minecraft:lava'),
				Fluid.empty.isEmpty()
			].join('/')
	)
})
```

## What it does

The water ID passed `Fluid.exists`. A missing ID failed. The list `Fluid.types` contained lava, and `Fluid.getId(Fluid.getType('minecraft:lava'))` returned the original ID. Flowing water retained the distinct ID `minecraft:flowing_water`. The empty stack had ID `minecraft:empty`, amount zero and `isEmpty()` true.
