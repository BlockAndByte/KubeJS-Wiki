---
layout: wiki
title: "Change a chat component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.chat with the callback below.
PlayerEvents.chat(event => {
	// Set component using the values below.
	event.component = Text.of('[chat] ' + event.message)
	console.info(
		'chat ' +
			event.username +
			' ' +
			event.message +
			' ' +
			event.component.string
	)
})
```

## What it does

Sets and reads back a component prefixed with `[chat]`. This example replaces the component with plain text.
