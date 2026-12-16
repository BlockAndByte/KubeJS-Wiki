---
layout: wiki
title: "Walk a sequence of components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('A').append(Text.of('B'))
	// Set the initial parts value.
	const parts = []
	line.forEach(part => parts.push(part.getString()))
	console.info('text-iterate ' + parts.join(', '))
})
```

## What it does

Visits the root and then its sibling. The root’s `getString()` already includes the sibling, so the log reads `AB, B`.
