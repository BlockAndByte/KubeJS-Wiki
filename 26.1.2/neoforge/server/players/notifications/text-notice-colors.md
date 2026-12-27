---
title: Read optional notification colors
topic_id: core.server.text-notice-colors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-notice-colors.example
section: Server scripts
related:
  - core.server.text-notice-shadow
  - core.server.text-notice-icon
  - core.server.text-notice-duration
  - core.server.player-toast
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Notification.ofText(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `Text.of('Ready')` | Text component to use. |

Create a notification with `Notification.ofText(component)`. Check `.present` on the outline, border and background color options before reading a value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a notification to inspect without sending it.
	const note = Notification.ofText(Text.of('Ready'))
	console.info(
		'text-notice-colors ' +
			(note.outlineColor().present +
				' / ' +
				note.borderColor().present +
				' / ' +
				note.backgroundColor().present)
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Ready')` with `Text.of('Ready').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Outline, border and background colors are all unspecified by default. This example inspects the data without displaying a notification.
