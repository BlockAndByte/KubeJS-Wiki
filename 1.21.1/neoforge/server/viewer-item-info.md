---
title: "Add information to an item entry"
topic_id: core.server.viewer-item-info
kind: guide
folders:
  - server_scripts
examples:
  - core.server.viewer-item-info.example1
---

Save this in `kubejs/server_scripts/viewer-item-info.js`. Restart Minecraft and open a world.

## Syntax

`event.add(filter, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `'minecraft:diamond_hoe'` | The item to describe. |
| `lines` | `[Text.of('Use on dirt to make farmland.')]` | A list of text components for the entry. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Use on dirt to make farmland.'` | Content of the new text component. |

## Example

```javascript
// Select item entries and run the callback when viewer data is collected.
RecipeViewerEvents.addInformation('item', event => {
	// Match the diamond hoe and supply the lines of information to display.
	event.add('minecraft:diamond_hoe', [Text.of('Use on dirt to make farmland.')])
})
```

For bold gold text with italics turned off, replace `Text.of('Use on dirt to make farmland.')` with `Text.of('Use on dirt to make farmland.').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The server supplied the information for the diamond hoe. A stick did not match. The diamond hoe recipe remained available. The check examined the server’s viewer data. How the entry appears depends on the installed viewer.
