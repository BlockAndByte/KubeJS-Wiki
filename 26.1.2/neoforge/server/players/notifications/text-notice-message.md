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

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in note.
	const note = Notification.ofText(Text.of('Ready'))
	console.info('text-notice-message ' + note.text().string)
})
```

## What it does

The text field reads `Ready`. This example inspects the data without displaying a notification.
