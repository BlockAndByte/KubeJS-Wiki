---
title: Add hover text
topic_id: core.server.text-hover
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-hover.example
section: Server scripts
related:
  - core.server.text-click-link
  - core.server.text-click-run
  - core.server.text-icons-actions
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).hover(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Item'` | Content of the new text component. |
| `text` | `Text.of('Diamond')` | Text to display. |

Pass the tooltip component to `.hover(text)` on the label. Read `style.hoverEvent` to inspect it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-hover ' + Text.of('Item').hover(Text.of('Diamond')).style.hoverEvent
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Item')` with `Text.of('Item').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches a show-text event containing `Diamond` to the label `Item`. The log shows the event stored on the style.
