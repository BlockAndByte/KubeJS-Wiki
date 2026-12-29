---
title: "Add a crafting hint and an icon"
summary: "Show a recipe hint and an oak plank icon when the player hovers over a stick."
topic_id: addon.tooltipjs.stick
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.stick.example1
---

Show a recipe hint and an oak plank icon when the player hovers over a stick.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/stick.js`.

## Syntax

`TooltipJSEvents.itemToolTip(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Only handle this item. |
| `callback` | `event => { … }` | Edit the text lines. |

`event.add(item, line)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `event.stack.item` | Match the item in the current stack. |
| `line` | `Text.gold('Two planks make four sticks')` | Append a colored line. |

`TooltipJSEvents.gatherComponents(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Only handle this item. |
| `callback` | `event => { … }` | Arrange the components before rendering. |

`tjs$TooltipUtil.itemTooltip(stack, size)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:oak_planks')` | Choose the ingredient icon. |
| `size` | `24` | Set the height in GUI pixels. |

`event.add(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `tjs$TooltipUtil.itemTooltip(Item.of('minecraft:oak_planks'), 24)` | Append this component to the tooltip. |

## Example

```javascript
// Show the recipe only on sticks.
TooltipJSEvents.itemToolTip('minecraft:stick', event => {
	// Keep the item name and append a gold hint.
	event.add(event.stack.item, Text.gold('Two planks make four sticks'))
})

// Add an ingredient icon below the text.
TooltipJSEvents.gatherComponents('minecraft:stick', event => {
	// Give the plank icon a height of 24 pixels.
	event.add(tjs$TooltipUtil.itemTooltip(Item.of('minecraft:oak_planks'), 24))
})
```

## What it does

Hover over a stick. The name stays at the top, the crafting hint appears in gold, and a 24-pixel oak plank icon appears below it. Hovering over oak planks shows their ordinary tooltip.

The two calls to `event.add` belong to different events. The first appends text. The second attaches a drawable component. To inspect an icon without displaying it, see [Build an item tooltip](item.md).
