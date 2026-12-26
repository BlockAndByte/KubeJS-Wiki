---
title: Energize steel in batches
topic_id: addon.powahjs.powah-steel-batches
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-steel-batches.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the energized steel recipe from Powah 7.0.4-alpha. Use it on its own when checking the costs.

## Syntax

`Powah.bulkEnergizing(event, ingredients, output, energy, idPrefix, maxSlots)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `ingredients` | `['#c:ingots/iron', '#c:ingots/gold']` | Ingredients consumed by the recipe. |
| `output` | `Item.of('powah:steel_energized', 2)` | Item or stack produced by the recipe. |
| `energy` | `10000` | Energy required for the operation. |
| `idPrefix` | `'kubejs:steel_batch'` | Prefix shared by the generated energizing recipe IDs. |
| `maxSlots` | `6` | Maximum number of input slots allowed per generated recipe. |

`Powah.bulkEnergizing(event, ingredients, output, energy, idPrefix, maxSlots)` uses the recipe event, ingredients for one batch, result per batch, FE per batch, recipe ID prefix and slot limit. Iron and gold occupy two slots per batch.

## Example

```javascript
// Replace the original steel recipe with three batch sizes.
ServerEvents.recipes(event => {
	// Remove the original single batch so the inputs stay unique.
	event.remove({ id: 'powah:energizing/energized_steel' })

	// Allow up to six ingredient slots in the energizing orb.
	// Event, unit ingredients, unit output, energy per unit, ID prefix, max slots.
	Powah.bulkEnergizing(
		event,
		['#c:ingots/iron', '#c:ingots/gold'],
		// Item, count.
		Item.of('powah:steel_energized', 2),
		10000,
		'kubejs:steel_batch',
		6
	)
})
```

## What it does

One iron ingot and one gold ingot make two energized steel for 10,000 FE. Two pairs make four for 20,000 FE. Three pairs make six for 30,000 FE. The six slots leave no room for a fourth pair.
