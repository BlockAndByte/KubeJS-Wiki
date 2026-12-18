---
layout: wiki
title: "Distinguish item stacks in JEI"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

With JEI installed, choose which stack details count toward identity. These examples use core KubeJS without the KubeJEI addon.

```javascript
// Define the differences JEI should recognize
RecipeViewerEvents.registerSubtypes('item', event => {
	// Distinguish stick stacks by count
	event.register('minecraft:stick', stack => 'n' + stack.getCount())
	// Distinguish paper by its custom name
	event.useComponents('minecraft:paper', ['minecraft:custom_name'])
})
// Add another stick entry
RecipeViewerEvents.addEntries('item', event => {
	// Show a pair of sticks
	event.add([Item.of('minecraft:stick', 2)])
})
```

## What it does

JEI distinguishes one stick from two and named paper from plain paper. The list includes the two-stick stack.
