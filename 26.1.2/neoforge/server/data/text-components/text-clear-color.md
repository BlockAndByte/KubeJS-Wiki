---
title: Clear a text color
topic_id: core.server.text-clear-color
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-clear-color.example
section: Server scripts
related:
  - core.server.text-icons-types
  - core.server.text-icons-status
  - core.server.text-click-file
  - core.server.text-lore
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).gold().noColor()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Item'` | Content of the new text component. |

`.noColor()` removes the component’s explicit color. Here it follows `.gold()`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-clear-color ' + (Text.of('Item').gold().noColor().style.color == null)
	)
})
```

## What it does

Applies gold and then removes the explicit color. The style has no color after `noColor()`.
