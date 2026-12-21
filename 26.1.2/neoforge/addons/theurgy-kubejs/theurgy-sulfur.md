---
title: Register alchemical sulfur
topic_id: addon.theurgy-kubejs.theurgy-sulfur
kind: guide
addon_id: theurgy-kubejs
folders:
  - startup_scripts
examples:
  - addon.theurgy-kubejs.theurgy-sulfur.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use a vanilla item to identify the source of a sulfur derivative.

## Syntax

Use `.sourceItem(id)` to choose the source and `.jarIcon(id)` to set its icon separately. `.derivativeTier` and `.sulfurType` set the tier and category.

## Example

```javascript
// Register a sulfur derivative for a diamond.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Set the source, tier and material category.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:sample_sulfur', 'theurgy:alchemical_sulfur')
		.sourceItem('minecraft:diamond')
		.sourceName('Diamond')
		.derivativeTier('rare')
		.sulfurType('gems')
		.jarIcon('minecraft:glass_bottle')
})
```

## What it does

The registered sulfur reports diamond as its source, rare as its tier and gems as its category.
