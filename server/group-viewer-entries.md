---
layout: wiki
title: "Group recipe viewer entries"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle RecipeViewerEvents.groupEntries with the callback below.
RecipeViewerEvents.groupEntries('item', event =>
	event.group('minecraft:diamond', 'example:gems', 'Gems'))
```

## What it does

Sends the diamond filter, group ID `example:gems` and label **Gems** together. The group ID identifies this view of the items.

## Fluid example

```javascript
// Handle RecipeViewerEvents.groupEntries with the callback below.
RecipeViewerEvents.groupEntries('fluid', event =>
	event.group('minecraft:water', 'example:water', 'Water'))
```

Groups water under the label **Water**.
