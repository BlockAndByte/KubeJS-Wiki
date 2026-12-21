---
title: Add recipe viewer information
topic_id: core.server.viewer-information
kind: guide
folders:
  - server_scripts
examples:
  - core.server.viewer-information.example
section: Server scripts
related:
  - core.server.add-viewer-entry
  - core.client.jei-information
  - core.client.jei-fluids
  - core.server.viewer-subtypes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.add(filter, lines)` attaches an array of text lines to matching entries.

`RecipeViewerEvents.addInformation(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addInformation` fires. |

`event.add('minecraft:emerald', ['Used in trading'])` Entry, information lines.

`RecipeViewerEvents.addInformation(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'fluid'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addInformation` fires. |

`event.add('minecraft:lava', ['Found in the Nether'])` Entry, information lines.

## Examples

```javascript
// Handle RecipeViewerEvents.addInformation with the callback below.
// Type, viewer callback.
RecipeViewerEvents.addInformation('item', event =>
	// Entry, information lines.
	event.add('minecraft:emerald', ['Used in trading']))
```

## What it does

Attaches one line of information to the emerald filter. Pass the lines in an array.

## Fluid example

```javascript
// Handle RecipeViewerEvents.addInformation with the callback below.
// Type, viewer callback.
RecipeViewerEvents.addInformation('fluid', event =>
	// Entry, information lines.
	event.add('minecraft:lava', ['Found in the Nether']))
```

Attaches the line **Found in the Nether** to lava.
