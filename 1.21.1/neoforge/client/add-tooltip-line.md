---
title: "Add a tooltip line"
topic_id: core.client.add-tooltip-line
kind: guide
folders:
  - client_scripts
examples:
  - core.client.add-tooltip-line.example1
---

Save this in `kubejs/client_scripts/add-tooltip-line.js`. Restart Minecraft and open a world.

## Syntax

`event.add(filter, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `'minecraft:diamond_hoe'` | Item to match. |
| `lines` | `[Text.of('Use on dirt to make farmland.')]` | Text to append. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Use on dirt to make farmland.'` | Content of the new text component. |

## Example

```javascript
// Add a line to the diamond hoe tooltip.
ItemEvents.modifyTooltips(event => {
	// Choose the item ID, then supply the line to append.
	event.add('minecraft:diamond_hoe', [Text.of('Use on dirt to make farmland.')])
})
```

For bold gold text with italics turned off, replace `Text.of('Use on dirt to make farmland.')` with `Text.of('Use on dirt to make farmland.').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The diamond hoe shows a farming hint at the bottom of its normal tooltip.

The rendered tooltip placed the new line below attack damage and attack speed.

## Related tasks

- [Choose the line position](insert-tooltip-line.md)
- [Clear existing text](clear-tooltip-lines.md)
- [Update a tooltip dynamically](dynamic-tooltip-line.md)
