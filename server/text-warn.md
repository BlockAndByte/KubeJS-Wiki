---
layout: wiki
title: "Build information and warning messages"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-warn ' + (Text.info('Ready').getString() + ' / ' + Text.warn('Check').getString())
	)
})
```

## What it does

Reads the plain text of the information and warning components. Both included an icon prefix in the plain string.
