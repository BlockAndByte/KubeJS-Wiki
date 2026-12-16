---
layout: wiki
title: "Build a titled notification"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in note.
	const note = Notification.ofTitle(Text.of('Garden'), Text.of('Ready'))
	console.info('text-notice-title ' + note.text().getString().split('\n').join(' / '))
})
```

## What it does

The title and body are separated by a newline. The example prints them as `Garden / Ready`. This example inspects the data without displaying a notification.
