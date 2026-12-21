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

## What it does

The registered template used both slot descriptions. The client tooltip included Garden tools and Gems, and the builder held the bold and italic styles. This example leaves icon lists at their defaults.
