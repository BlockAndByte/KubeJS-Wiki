---
title: Add a web link
topic_id: core.server.text-click-link
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-click-link.example
section: Server scripts
related:
  - core.server.text-hover
  - core.server.text-click-run
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).clickOpenUrl(url)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Details'` | Content of the new text component. |
| `url` | `'https://kubejs.com/'` | Address opened when the player clicks the text. |

Call `.clickOpenUrl(url)` on a text label. Read `style.clickEvent` to inspect the stored action without activating it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickOpenUrl('https://kubejs.com/')
	console.info('text-click-link ' + line.style.clickEvent)
})
```

For bold gold text with italics turned off, replace `Text.of('Details')` with `Text.of('Details').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches `OpenUrl[uri=https://kubejs.com/]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
