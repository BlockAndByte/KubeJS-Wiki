---
title: Check notification text shadow
topic_id: core.server.text-notice-shadow
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-notice-shadow.example
section: Server scripts
related:
  - core.server.text-notice-message
  - core.server.text-notice-title
  - core.server.text-notice-icon
  - core.server.text-notice-colors
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`note.textShadow()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a notification to inspect without sending it.
	const note = Notification.ofText(Text.of('Ready'))
	console.info('text-notice-shadow ' + note.textShadow())
})
```

For bold gold text with italics turned off, replace `Text.of('Ready')` with `Text.of('Ready').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The text shadow flag defaults to `false`. This example inspects the data without displaying a notification.
