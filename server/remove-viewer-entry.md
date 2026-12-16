---
layout: wiki
title: "Remove a recipe viewer entry"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle RecipeViewerEvents.removeEntries with the callback below.
RecipeViewerEvents.removeEntries('item', event => event.remove('minecraft:stick'))
```

## What it does

Sends a filter matching sticks in the standard removal list. The filter leaves gravel alone.

## Fluid example

```javascript
// Handle RecipeViewerEvents.removeEntries with the callback below.
RecipeViewerEvents.removeEntries('fluid', event => event.remove('minecraft:lava'))
```

Matches lava and leaves water alone.
