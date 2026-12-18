---
title: Build information and warning messages
topic_id: core.server.text-warn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-warn.example
section: Server scripts
related:
  - core.server.text-icons-components
  - core.server.text-special
  - core.server.text-icons-types
  - core.server.text-icons-status
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-warn ' + (Text.info('Ready').string + ' / ' + Text.warn('Check').string)
	)
})
```

## What it does

Reads the plain text of the information and warning components. Both included an icon prefix in the plain string.
