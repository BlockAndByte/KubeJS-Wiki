---
title: Set a clipboard action
topic_id: core.server.text-click-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-click-copy.example
section: Server scripts
related:
  - core.server.text-translate
  - core.server.text-icons-boolean
  - core.server.text-font
  - core.server.text-insertion
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).clickCopy(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Details'` | Content of the new text component. |
| `text` | `'Diamond'` | Text copied to the clipboard when clicked. |

Call `.clickCopy(text)` on a text label. Read `style.clickEvent` to inspect the stored action without activating it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickCopy('Diamond')
	console.info('text-click-copy ' + line.style.clickEvent)
})
```

For bold gold text with italics turned off, replace `Text.of('Details')` with `Text.of('Details').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches `CopyToClipboard[value=Diamond]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
