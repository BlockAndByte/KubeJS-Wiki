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

## Syntax

`event.group(filter, id, label)` selects entries, assigns a group identifier and supplies a display label.

`RecipeViewerEvents.groupEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.groupEntries` fires. |

`event.group('minecraft:diamond', 'example:gems', 'Gems')` Entry filter, group ID, display name.

`RecipeViewerEvents.groupEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'fluid'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.groupEntries` fires. |

`event.group('minecraft:water', 'example:water', 'Water')` Entry filter, group ID, display name.

## Examples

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
