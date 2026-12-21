---
title: "Add a tooltip line"
topic_id: core.client.add-tooltip
kind: guide
folders:
  - client_scripts
examples:
  - core.client.add-tooltip.example1
---

Save this in `kubejs/client_scripts/add-tooltip.js`. Restart Minecraft.

## Syntax

`event.add(item, text)` supplies a fixed tooltip line for one item.

## Example

```javascript
// Register the item tooltip callback.
ItemEvents.tooltip(event => {
	// Select a stick and supply the text to append.
	event.add('minecraft:stick','Tooltip check')
})
```

## What it does

The stick tooltip ended with the added line when queried on the client. Writing a static tooltip for the diamond hoe populated only its entry in a separate handler map.
