---
layout: wiki
title: "Check the default notification icon"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in note.
	const note = Notification.ofText(Text.of('Ready'))
	console.info('text-notice-icon ' + (note.icon().isPresent() + ' / ' + note.iconSize()))
})
```

## What it does

The default icon is absent and the configured icon size is 16. This example inspects the data without displaying a notification.
