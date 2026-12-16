---
layout: wiki
title: "Build status labels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial icons value.
	const icons = [
		TextIcons.yes(),
		TextIcons.no(),
		TextIcons.warn(),
		TextIcons.error(),
		TextIcons.info()
	]
	console.info('text-icons-status ' + icons.map(icon => icon.getString()).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `Y X W ! I`. The client may draw these characters differently using the icon font.
