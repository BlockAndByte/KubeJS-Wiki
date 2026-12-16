---
layout: wiki
title: "Add recipe viewer information"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle RecipeViewerEvents.addInformation with the callback below.
RecipeViewerEvents.addInformation('item', event =>
	event.add('minecraft:emerald', ['Used in trading']))
```

## What it does

Attaches one line of information to the emerald filter. Pass the lines in an array.

## Fluid example

```javascript
// Handle RecipeViewerEvents.addInformation with the callback below.
RecipeViewerEvents.addInformation('fluid', event =>
	event.add('minecraft:lava', ['Found in the Nether']))
```

Attaches the line **Found in the Nether** to lava.
