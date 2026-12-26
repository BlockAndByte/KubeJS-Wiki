---
title: Count items inside a bundle
topic_id: core.server.guide-parts-bundle
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-bundle.example
section: Server scripts
related:
  - core.server.guide-parts-fire-before
  - core.server.guide-parts-speed
  - core.server.guide-parts-unbreakable
  - core.server.guide-parts-modifiers
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:bundle'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:bundle_contents': [{ id: 'minecraft:stick', count: 2 }] }` | The values to apply to this stack. |

Compare the count in the first stack with the size of the bundle’s stack list. Two sticks in a single stack occupy one entry.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:bundle', {
		'minecraft:bundle_contents': [{ id: 'minecraft:stick', count: 2 }]
	})
	console.info(
		'Count items inside a bundle (bundle) = ' +
			stack.get('minecraft:bundle_contents').items().get(0).count()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:bundle', {
		'minecraft:bundle_contents': [{ id: 'minecraft:stick', count: 2 }]
	})
	console.info(
		'Count items inside a bundle (bundle slots) = ' +
			stack.get('minecraft:bundle_contents').size()
	)
})
```

## What it does

The first stack contains two sticks. The bundle holds one stack, so the second line reports `1`.
