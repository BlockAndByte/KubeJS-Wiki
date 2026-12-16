---
layout: wiki
title: "Set a clipboard action"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickCopy('Diamond')
	console.info('text-click-copy ' + line.getStyle().getClickEvent())
})
```

## What it does

Attaches `CopyToClipboard[value=Diamond]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
