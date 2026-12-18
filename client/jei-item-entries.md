---
layout: wiki
title: "Hide item entries in JEI"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

With JEI installed, remove individual items from the ingredient list. These examples use core KubeJS without the KubeJEI addon.

```javascript
// Hide gravel from the list
RecipeViewerEvents.removeEntries('item', event => {
	// Select gravel
	event.remove('minecraft:gravel')
})
// Remove flint using the complete removal event
RecipeViewerEvents.removeEntriesCompletely('item', event => {
	// Select flint
	event.remove('minecraft:flint')
})
```

## What it does

Gravel and flint both become invisible in JEI. Visibility alone does not establish how the two events differ internally.
