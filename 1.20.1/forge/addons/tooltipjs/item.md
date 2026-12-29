---
title: "Build an item tooltip"
topic_id: addon.tooltipjs.item
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.item.example1
---

Requires [TooltipJS 1.0.1](https://www.curseforge.com/minecraft/mc-mods/tooltipjs/files/7453582).

`kubejs/client_scripts/tooltipjs_item.js`

## Syntax

`tjs$TooltipUtil.itemTooltip(stack, size)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |
| `size` | `24` | Size used to display the tooltip. |

`tjs$TooltipUtil.itemTooltip(stack, size)` builds the item tooltip. Read `height` to check its size in pixels.

## Example

Create a tooltip component for a diamond hoe and log its height.

```javascript
// Prepare an item icon for a tooltip.
ClientEvents.loggedIn(event => {
	// Choose the diamond hoe and an icon size of 24 pixels.
	let icon = tjs$TooltipUtil.itemTooltip(Item.of('minecraft:diamond_hoe'), 24)
	console.info(icon.height)
})
```

## What it does

The client reported 24 pixels.

TooltipJS registers `tjs$TooltipUtil` as its script binding. Calling `tjs$TooltipUtil.itemTooltip(stack)` uses a height of 10 pixels. Pass `24` as the second argument for the larger icon shown here.

To display the icon on an item, follow [Add a crafting hint and an icon](stick.md).
