---
title: Add an item tooltip line
topic_id: core.client.add-an-item-tooltip-line
kind: guide
folders:
  - client_scripts
examples:
  - core.client.add-an-item-tooltip-line.example
section: Client scripts
related:
  - core.client.left-debug
  - core.client.right-debug
  - core.client.post-shader
  - core.startup.menu-screen-event
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

Inside `ItemEvents.modifyTooltips`, use `event.add(filter, lines)` for fixed text. For a value that depends on the stack, use `event.modify(filter, callback)` to attach `lines.dynamic(id)`. Use that same ID in `ItemEvents.dynamicTooltips(id, callback)` and add the calculated lines there.

## Examples

```javascript
// Handle ItemEvents.modifyTooltips with the callback below.
ItemEvents.modifyTooltips(event => {
	// Add the entries configured below.
	// Item filter, tooltip lines.
	event.add(Ingredient.of('minecraft:diamond_hoe'), [Text.of('Use on dirt to till it.')])
})
```

## What it does

Adds a line to the diamond hoe tooltip below its usual item information. Hover over a diamond hoe in your inventory to see it.

## Add a line that uses the current item

```javascript
// Handle ItemEvents.modifyTooltips with the callback below.
ItemEvents.modifyTooltips(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:diamond_hoe and apply the changes in the callback.
	event.modify(Ingredient.of('minecraft:diamond_hoe'), lines => lines.dynamic('hoe_durability'))
})

// Handle ItemEvents.dynamicTooltips with the callback below.
// ID, tooltip handler.
ItemEvents.dynamicTooltips('hoe_durability', event => {
	if (!event.startup) {
		// Add the entries configured below.
		event.add([
			Text.of(
				'Remaining durability: ' + (event.item.maxDamage - event.item.damageValue)
			)
		])
	}
})
```

The tooltip displays the remaining durability of the diamond hoe you hover over. The dynamic handler uses the ID passed to `lines.dynamic()`.
