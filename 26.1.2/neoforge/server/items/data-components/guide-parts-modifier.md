---
title: Check for a specific modifier
topic_id: core.server.guide-parts-modifier
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-modifier.example
section: Server scripts
related:
  - core.server.guide-parts-attribute
  - core.server.guide-parts-fire-before
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`stack.hasAttributeModifier(attributeId, modifierId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attributeId` | `'minecraft:attack_speed'` | Attribute whose modifiers should be searched. |
| `modifierId` | `'minecraft:base_attack_speed'` | Identifier of the specific modifier to find. |

`stack.hasAttributeModifier(attributeId, modifierId)` checks whether the selected attribute includes the named modifier.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info(
		'Check for a specific modifier = ' +
			// Attribute, modifier ID.
			stack.hasAttributeModifier('minecraft:attack_speed', 'minecraft:base_attack_speed')
	)
})
```

## What it does

The diamond hoe returns `true` for this combination of attribute and modifier ID.
