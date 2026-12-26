---
title: Define recipe viewer subtypes
topic_id: core.server.viewer-subtypes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.viewer-subtypes.example
section: Server scripts
related:
  - core.server.viewer-information
  - core.client.jei-fluids
  - core.client.jei-item-subtypes
  - core.server.group-viewer-entries
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.useComponents(target, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:potion'` | Entry whose subtypes are distinguished by components. |
| `components` | `['minecraft:potion_contents']` | Components the viewer compares when distinguishing subtypes. |

`event.useComponents(useComponents)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `useComponents` | `'minecraft:enchanted_book'` | Entry whose subtypes should be distinguished. |

`RecipeViewerEvents.registerSubtypes(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Viewer entry type to work with, such as items or fluids. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.registerSubtypes` fires. |

`event.useComponents(target, components)` records component choices on the server. The one-argument form omits the list.

`event.useComponents('minecraft:potion', ['minecraft:potion_contents'])` Item, components to compare.

`event.useComponents('minecraft:water', ['minecraft:custom_name'])` Item, components to compare.

## Examples

```javascript
// Handle RecipeViewerEvents.registerSubtypes with the callback below.
// Type, viewer callback.
RecipeViewerEvents.registerSubtypes('item', event => {
	// Use components using the values below.
	// Item, components to compare.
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
// Type, viewer callback.
RecipeViewerEvents.registerSubtypes('fluid', event => {
	// Use components using the values below.
	// Fluid, components to compare.
	event.useComponents('minecraft:water', ['minecraft:custom_name'])
	// Use components using the values below.
	event.useComponents('minecraft:lava')
})
```

Records the custom name component for water and uses the single-argument form for lava.

These are server-side records. The [JEI fluid test](../../../client/recipes/recipe-viewer/jei-fluids.md) found that water subtype registration failed on the client.

## Issues

> In server scripts, `event.register` with a custom subtype callback throws `UnsupportedOperationException` for both items and fluids. Use `event.useComponents` to describe subtypes with data components.
