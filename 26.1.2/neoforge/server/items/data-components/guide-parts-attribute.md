---
title: Check for item attribute modifiers
topic_id: core.server.guide-parts-attribute
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-attribute.example
section: Server scripts
related:
  - core.server.guide-parts-modifier
  - core.server.guide-parts-fire-before
  - core.server.guide-parts-speed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`stack.attributeModifiers.modifiers().size()`

Read `stack.attributeModifiers.modifiers().size()` to count the entries before comparing the result with zero.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info(
		'Check for item attribute modifiers = ' +
			(stack.attributeModifiers.modifiers().size() > 0)
	)
})
```

## What it does

The diamond hoe has at least one attribute modifier, so the comparison returns `true`.
