---
layout: wiki
title: "Add information to JEI entries"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

With JEI installed, attach text to items and fluids. These examples use core KubeJS without the KubeJEI addon.

```javascript
// Add an item information page
RecipeViewerEvents.addInformation('item', event => {
	// Attach a note to the diamond hoe
	event.add('minecraft:diamond_hoe', [Text.of('Garden notes')])
})
// Add fluid information
RecipeViewerEvents.addInformation('fluid', event => {
	// Attach a note to water
	event.add('minecraft:water', [Text.of('Spring water')])
})
```

## What it does

JEI registers Garden notes for the diamond hoe and Spring water for water.
