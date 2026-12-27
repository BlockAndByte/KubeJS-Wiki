---
title: Build a text notification
topic_id: core.server.text-notice-message
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-notice-message.example
section: Server scripts
related:
  - core.server.text-notice-title
  - core.server.text-notice-shadow
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Notification.ofText(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `Text.of('Ready')` | Text component to use. |

`note.text()`

`Notification.ofText(component)` creates a message. Read `note.text().string` for its plain text.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a notification to inspect without sending it.
	const note = Notification.ofText(Text.of('Ready'))
	console.info('text-notice-message ' + note.text().string)
})
```

For bold gold text with italics turned off, replace `Text.of('Ready')` with `Text.of('Ready').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The text field reads `Ready`. This example inspects the data without displaying a notification.
