---
title: "Add an information page in JEI"
topic_id: core.client.jei-information
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-information.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-information.js`. Restart Minecraft.

## Syntax

`event.addItem(item, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |
| `lines` | `[Text.of('Tills soil for crops')]` | Text lines to display. |

`event.addItem(item, lines)` attaches a list of text lines to an item in JEI.

## Example

```javascript
// Register a description for JEI.
JEIEvents.information(event => {
	// Attach the description to a diamond hoe.
	event.addItem('minecraft:diamond_hoe', [Text.of('Tills soil for crops')])
})
```

For bold gold text with italics turned off, replace `Text.of('Tills soil for crops')` with `Text.of('Tills soil for crops').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The JEI information recipes included the text “Tills soil for crops” for the diamond hoe. The array contains the description lines.
