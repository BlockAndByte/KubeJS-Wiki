---
title: Check tag membership for water
topic_id: core.server.guide-collections-holder-fluid-positive
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-fluid-positive.example
section: Server scripts
related:
  - core.server.guide-collections-holder-block-positive
  - core.server.guide-collections-holder-item-positive
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`obj.hasTag(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifier of the tag to check. |

`obj.hasTag(id)` checks the fluid against a tag ID without the `#` prefix. Compare the known tag with a missing one.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Get the fluid type from a water stack.
	const obj = Fluid.water(500).fluid
	console.info(
		'Check tag membership for water (holder fluid positive) = ' + obj.hasTag('minecraft:water')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Get the fluid type from a water stack.
	const obj = Fluid.water(500).fluid
	console.info(
		'Check tag membership for water (holder fluid negative) = ' +
			obj.hasTag('minecraft:missing_example')
	)
})
```

## What it does

The first lookup finds the expected tag. The second returns `false` for the missing tag ID.
