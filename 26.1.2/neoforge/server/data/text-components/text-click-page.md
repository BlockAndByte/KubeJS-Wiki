---
title: Link to a book page
topic_id: core.server.text-click-page
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-click-page.example
section: Server scripts
related:
  - core.server.text-structure
  - core.server.text-join
  - core.server.text-click-copy
  - core.server.text-click-file
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).clickChangePage(page)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Details'` | Content of the new text component. |
| `page` | `'2'` | Page number to display when the text is clicked. |

Call `.clickChangePage(page)` on a text label. Read `style.clickEvent` to inspect the stored action without activating it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickChangePage('2')
	console.info('text-click-page ' + line.style.clickEvent)
})
```

For bold gold text with italics turned off, replace `Text.of('Details')` with `Text.of('Details').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches `ChangePage[page=2]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
