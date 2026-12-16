---
layout: wiki
title: "Add a web link"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickOpenUrl('https://kubejs.com/')
	console.info('text-click-link ' + line.getStyle().getClickEvent())
})
```

## What it does

Attaches `OpenUrl[uri=https://kubejs.com/]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
