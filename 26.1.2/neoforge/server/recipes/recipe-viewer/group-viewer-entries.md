---
title: Group recipe viewer entries
topic_id: core.server.group-viewer-entries
kind: guide
folders:
  - server_scripts
examples:
  - core.server.group-viewer-entries.example
section: Server scripts
related:
  - core.server.viewer-subtypes
  - core.client.jei-item-subtypes
  - core.client.jei-hide-category
  - core.client.jei-hide-recipes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle RecipeViewerEvents.groupEntries with the callback below.
// Type, viewer callback.
RecipeViewerEvents.groupEntries('item', event =>
	// Entry filter, group ID, display name.
	event.group('minecraft:diamond', 'example:gems', 'Gems'))
```

## What it does

Sends the diamond filter, group ID `example:gems` and label **Gems** together. The group ID identifies this view of the items.

## Fluid example

```javascript
// Handle RecipeViewerEvents.groupEntries with the callback below.
// Type, viewer callback.
RecipeViewerEvents.groupEntries('fluid', event =>
	// Entry filter, group ID, display name.
	event.group('minecraft:water', 'example:water', 'Water'))
```

Groups water under the label **Water**.
