---
layout: wiki
title: "Build resource labels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial icons value.
	const icons = [TextIcons.logo(), TextIcons.id(), TextIcons.tag(), TextIcons.fire()]
	console.info('text-icons-types ' + icons.map(icon => icon.getString()).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `K D T F`. The client may draw these characters differently using the icon font.
