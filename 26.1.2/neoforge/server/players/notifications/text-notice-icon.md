---
title: Check the default notification icon
topic_id: core.server.text-notice-icon
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-notice-icon.example
section: Server scripts
related:
  - core.server.text-notice-title
  - core.server.text-notice-shadow
  - core.server.text-notice-colors
  - core.server.text-notice-duration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`note.icon()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a notification to inspect without sending it.
	const note = Notification.ofText(Text.of('Ready'))
	console.info('text-notice-icon ' + (note.icon().present + ' / ' + note.iconSize()))
})
```

For bold gold text with italics turned off, replace `Text.of('Ready')` with `Text.of('Ready').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The default icon is absent and the configured icon size is 16. This example inspects the data without displaying a notification.
