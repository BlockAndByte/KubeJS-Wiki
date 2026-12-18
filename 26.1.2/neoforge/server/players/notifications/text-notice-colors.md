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
  - core.server.player-toast-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in note.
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

## What it does

Outline, border and background colors are all unspecified by default. This example inspects the data without displaying a notification.
