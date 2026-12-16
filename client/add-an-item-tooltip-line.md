---
layout: wiki
title: "Add an item tooltip line"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Handle ItemEvents.modifyTooltips with the callback below.
ItemEvents.modifyTooltips(event => {
	// Add the entries configured below.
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
	event.modify(Ingredient.of('minecraft:diamond_hoe'), lines => lines.dynamic('hoe_durability'))
})

// Handle ItemEvents.dynamicTooltips with the callback below.
ItemEvents.dynamicTooltips('hoe_durability', event => {
	if (!event.startup) {
		// Add the entries configured below.
		event.add([
			Text.of(
				'Remaining durability: ' + (event.item.getMaxDamage() - event.item.getDamageValue())
			)
		])
	}
})
```

The tooltip displays the remaining durability of the diamond hoe you hover over. The dynamic handler uses the ID passed to `lines.dynamic()`.
