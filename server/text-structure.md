---
layout: wiki
title: "Inspect styled text and siblings"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('A').blue().append(Text.of('B'))
	console.info(
		'text-structure ' + (line.hasStyle() + ' / ' + line.hasSiblings() + ' / ' + line.isEmpty())
	)
})
```

## What it does

The component has a blue style, has a sibling after `append`, and is nonempty.
