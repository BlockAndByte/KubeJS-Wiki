---
title: Check tag membership for oak planks
topic_id: core.server.guide-collections-holder-item-positive
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-item-positive.example
section: Server scripts
related:
  - core.server.guide-collections-tag-count
  - core.server.guide-collections-holder-block-positive
  - core.server.guide-collections-holder-fluid-positive
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`obj.hasTag(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:planks'` | Identifier of the tag to check. |

`obj.hasTag(id)` checks the item against a tag ID without the `#` prefix. Compare the known tag with a missing one.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const obj = Item.of('minecraft:oak_planks').item
	console.info(
		'Check tag membership for oak planks (holder item positive) = ' +
			obj.hasTag('minecraft:planks')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const obj = Item.of('minecraft:oak_planks').item
	console.info(
		'Check tag membership for oak planks (holder item negative) = ' +
			obj.hasTag('minecraft:missing_example')
	)
})
```

## What it does

The first lookup finds the expected tag. The second returns `false` for the missing tag ID.
