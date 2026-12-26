---
title: Create a stack without attribute modifiers
topic_id: core.server.guide-parts-modifiers
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-modifiers.example
section: Server scripts
related:
  - core.server.guide-parts-bundle
  - core.server.guide-parts-unbreakable
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`stack.attributeModifiers.modifiers().size()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', { 'minecraft:attribute_modifiers': [] })
	console.info(
		'Create a stack without attribute modifiers = ' +
			stack.attributeModifiers.modifiers().size()
	)
})
```

## What it does

The empty modifier list overrides the diamond hoe’s usual modifiers. Its size is `0`.
