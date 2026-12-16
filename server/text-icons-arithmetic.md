---
layout: wiki
title: "Build arithmetic labels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial icons value.
	const icons = [TextIcons.plus(), TextIcons.minus(), TextIcons.tilde()]
	console.info('text-icons-arithmetic ' + icons.map(icon => icon.getString()).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `+ - ~`. The client may draw these characters differently using the icon font.
