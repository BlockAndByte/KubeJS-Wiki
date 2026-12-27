---
title: "Style smithing template labels"
topic_id: core.startup.template-styled-labels
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.template-styled-labels.example1
---

Save this in `kubejs/startup_scripts/template-styled-labels.js`. Restart the server.

## Syntax

`pattern.appliesToText` sets the base label. Use `ingredientsText` for the second label.

## Example

```javascript
// Register a template during item startup.
StartupEvents.registry('item',event=>{
	// Use orchard_pattern as the item ID and smithing_template as the builder type.
	const pattern=event.create('orchard_pattern','smithing_template')
	pattern.appliesToText=Text.of('Garden tools').bold()
	pattern.ingredientsText=Text.of('Gems').italic()
	pattern.appliesToSlotDescriptionText=Text.of('Place a hoe')
	pattern.ingredientSlotDescriptionText=Text.of('Place a diamond')
})
```

For bold gold text with italics turned off, replace `Text.of('Garden tools')` with `Text.of('Garden tools').gold().bold().italic(false)`. Keep any following calls on the same component.

### Example with optional settings

Replace `event.create('orchard_pattern','smithing_template')` with the following expression. Keep the rest of the chain in place.

`event.create('orchard_pattern','smithing_template').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The registered template used both slot descriptions. The client tooltip included Garden tools and Gems, and the builder held the bold and italic styles. This example leaves icon lists at their defaults.
