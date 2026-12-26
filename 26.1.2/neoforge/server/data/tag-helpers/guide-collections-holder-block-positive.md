---
title: Check tag membership for an oak log
topic_id: core.server.guide-collections-holder-block-positive
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-block-positive.example
section: Server scripts
related:
  - core.server.guide-collections-tag-count
  - core.server.guide-collections-holder-item-positive
  - core.server.guide-collections-holder-fluid-positive
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`obj.hasTag(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:logs'` | Identifier of the tag to check. |

`obj.hasTag(id)` checks the block against a tag ID without the `#` prefix. Compare the known tag with a missing one.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the oak log block.
	const obj = Block.getBlock('minecraft:oak_log')
	console.info(
		'Check tag membership for an oak log (holder block positive) = ' +
			obj.hasTag('minecraft:logs')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the oak log block.
	const obj = Block.getBlock('minecraft:oak_log')
	console.info(
		'Check tag membership for an oak log (holder block negative) = ' +
			obj.hasTag('minecraft:missing_example')
	)
})
```

## What it does

The first lookup finds the expected tag. The second returns `false` for the missing tag ID.
