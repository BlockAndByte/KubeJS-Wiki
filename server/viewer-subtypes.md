---
layout: wiki
title: "Define recipe viewer subtypes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle RecipeViewerEvents.registerSubtypes with the callback below.
RecipeViewerEvents.registerSubtypes('item', event => {
	// Use components using the values below.
	event.useComponents('minecraft:potion', ['minecraft:potion_contents'])
	// Use components using the values below.
	event.useComponents('minecraft:enchanted_book')
})
```

## What it does

Records potion contents as the component for distinguishing potions. The enchanted book example uses the overload that takes just the item filter. Both create subtype records.

## Fluid example

```javascript
// Handle RecipeViewerEvents.registerSubtypes with the callback below.
RecipeViewerEvents.registerSubtypes('fluid', event => {
	// Use components using the values below.
	event.useComponents('minecraft:water', ['minecraft:custom_name'])
	// Use components using the values below.
	event.useComponents('minecraft:lava')
})
```

Records the custom name component for water and uses the single-argument form for lava.

## Issues

> In server scripts, `event.register` with a custom subtype callback throws `UnsupportedOperationException` for both items and fluids. Use `event.useComponents` to describe subtypes with data components.
