---
layout: wiki
title: "Build component labels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial icons value.
	const icons = [TextIcons.prototypeComponent(), TextIcons.patchedComponent()]
	console.info('text-icons-components ' + icons.map(icon => icon.getString()).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `P Q`. The client may draw these characters differently using the icon font.
