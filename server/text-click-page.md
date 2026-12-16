---
layout: wiki
title: "Link to a book page"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickChangePage('2')
	console.info('text-click-page ' + line.getStyle().getClickEvent())
})
```

## What it does

Attaches `ChangePage[page=2]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
