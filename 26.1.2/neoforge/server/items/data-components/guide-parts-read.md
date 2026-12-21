---
title: Read a modifier by its ID
topic_id: core.server.guide-parts-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-read.example
section: Server scripts
related:
  - core.server.data-component-predicate
  - core.server.read-item-name-component
  - core.server.guide-parts-default
  - core.server.data-component-info
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`stack.getAttributeModifier(attributeId, modifierId)` looks for one specific entry. Check for a missing result before using the modifier.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info(
		'Read a modifier by its ID = ' +
			// Attribute, modifier ID.
			(stack.getAttributeModifier('minecraft:attack_speed', 'minecraft:base_attack_speed') !=
				null)
	)
})
```

## What it does

The lookup pairs the attack speed attribute with the base attack speed modifier ID. The diamond hoe has this entry.
