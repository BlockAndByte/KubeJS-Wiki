---
title: Add information to JEI entries
topic_id: core.client.jei-information
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-information.example
section: Client scripts
related:
  - core.server.add-viewer-entry
  - core.server.viewer-information
  - core.client.jei-fluids
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

With JEI installed, attach text to items and fluids. These examples use core KubeJS without the KubeJEI addon.

## Syntax

`event.add(filter, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `'minecraft:diamond_hoe'` | Limits which entries the call affects. |
| `lines` | `[Text.of('Garden notes')]` | Text lines to display. |

`RecipeViewerEvents.addInformation(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Viewer entry type to work with, such as items or fluids. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addInformation` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Garden notes'` | Content of the new text component. |

`event.add(filter, lines)` supplies the item or fluid and a list of text lines to JEI.

`event.add('minecraft:diamond_hoe', [Text.of('Garden notes')])` Entry, information lines.

## Example

```javascript
// Add an item information page
// Type, viewer callback.
RecipeViewerEvents.addInformation('item', event => {
	// Attach a note to the diamond hoe
	// Entry, information lines.
	event.add('minecraft:diamond_hoe', [Text.of('Garden notes')])
})
// Add fluid information
// Type, viewer callback.
RecipeViewerEvents.addInformation('fluid', event => {
	// Attach a note to water
	// Entry, information lines.
	event.add('minecraft:water', [Text.of('Spring water')])
})
```

For bold gold text with italics turned off, replace `Text.of('Garden notes')` with `Text.of('Garden notes').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

JEI registers Garden notes for the diamond hoe and Spring water for water.
