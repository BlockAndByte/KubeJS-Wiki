---
title: "Insert a tooltip line"
topic_id: core.client.insert-tooltip-line
kind: guide
folders:
  - client_scripts
examples:
  - core.client.insert-tooltip-line.example1
---

Save this in `kubejs/client_scripts/insert-tooltip-line.js`. Restart Minecraft and open a world.

## Syntax

`tooltip.insert(index, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Position after the item name. Counting starts at zero. |
| `lines` | `[Text.of('Collect water or lava.')]` | Text to insert. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Collect water or lava.'` | Content of the new text component. |

## Example

```javascript
// Put a tip directly below the item name.
ItemEvents.modifyTooltips(event => {
	// Select the bucket and edit its tooltip.
	event.modify('minecraft:bucket', tooltip => {
		// Insert at index 1 with the text in the list.
		tooltip.insert(1, [Text.of('Collect water or lava.')])
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Collect water or lava.')` with `Text.of('Collect water or lava.').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The empty bucket shows a hint directly below its name.
