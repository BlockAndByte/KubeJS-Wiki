---
title: "Add an information display in REI"
topic_id: core.client.rei-information
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rei-information.example1
---

Requires Roughly Enough Items 12.1.785 and Cloth Config 11.1.165. Disable JEI and REI Plugin Compatibilities for this setup.

Save this in `kubejs/client_scripts/rei-information.js`. Restart Minecraft.

## Syntax

`event.addItem(item, title, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |
| `title` | `Text.of('Garden tool')` | Title displayed to the player. |
| `lines` | `[Text.of('Tills soil for crops')]` | Text lines to display. |

`event.addItem(item, title, lines)` gives the item an information display with a title and a list of text lines.

## Example

```javascript
// Register a description for REI.
REIEvents.information(event => {
	// Give the item, the title and the description lines.
	event.addItem('minecraft:diamond_hoe', Text.of('Garden tool'), [Text.of('Tills soil for crops')])
})
```

For bold gold text with italics turned off, replace `Text.of('Garden tool')` with `Text.of('Garden tool').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

REI registered an information display titled “Garden tool” with the line “Tills soil for crops” for the diamond hoe.
