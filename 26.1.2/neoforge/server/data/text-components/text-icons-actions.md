---
title: Build action labels
topic_id: core.server.text-icons-actions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-actions.example
section: Server scripts
related:
  - core.server.text-hover
  - core.server.text-click-run
  - core.server.text-icons-arithmetic
  - core.server.text-icons-components
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial icons value.
	const icons = [TextIcons.copy(), TextIcons.camera(), TextIcons.crafting(), TextIcons.vscode()]
	console.info('text-icons-actions ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `C M A V`. The client may draw these characters differently using the icon font.
