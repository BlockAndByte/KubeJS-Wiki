---
title: "Add a line to all item tooltips"
topic_id: core.client.all-tooltips
kind: guide
folders:
  - client_scripts
examples:
  - core.client.all-tooltips.example1
---

Save this in `kubejs/client_scripts/all-tooltips.js`. Restart Minecraft.

## Syntax

`event.addToAll(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Shared'` | Text to display. |

`event.addToAll(text)` adds shared text without an item filter.

## Example

```javascript
// Register item tooltip rules.
ItemEvents.tooltip(event=>{
	// Add the same line to every item.
	event.addToAll('Shared')
})
```

## What it does

The diamond hoe and stick both included the Shared line. The line remained present in advanced tooltips.
