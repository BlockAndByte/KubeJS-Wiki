---
layout: wiki
title: "Create a file click event"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickOpenFile('latest.log')
	console.info('text-click-file ' + line.getStyle().getClickEvent())
})
```

## What it does

Attaches `OpenFile[path=latest.log]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
