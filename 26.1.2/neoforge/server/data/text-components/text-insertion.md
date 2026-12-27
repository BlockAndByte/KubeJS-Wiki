---
title: Set shift-click insertion text
topic_id: core.server.text-insertion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-insertion.example
section: Server scripts
related:
  - core.server.text-click-copy
  - core.server.text-font
  - core.server.text-click-suggest
  - core.server.text-bold
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).insertion(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Item'` | Content of the new text component. |
| `text` | `'minecraft:diamond'` | Text to display. |

`.insertion(text)` sets the insertion string independently of the visible label.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-insertion ' + Text.of('Item').insertion('minecraft:diamond').style.insertion
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Item')` with `Text.of('Item').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Stores `minecraft:diamond` as the insertion text on the label `Item`.
