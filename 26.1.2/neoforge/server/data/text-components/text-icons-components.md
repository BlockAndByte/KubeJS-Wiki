---
title: Build component labels
topic_id: core.server.text-icons-components
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-components.example
section: Server scripts
related:
  - core.server.text-icons-arithmetic
  - core.server.text-special
  - core.server.text-warn
  - core.server.text-icons-actions
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`TextIcons.prototypeComponent()`

`TextIcons.patchedComponent()`

Read `.string` on the components returned by `TextIcons.prototypeComponent()`, `TextIcons.patchedComponent()`. The log shows the underlying characters.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Collect the icon components in log order.
	const icons = [TextIcons.prototypeComponent(), TextIcons.patchedComponent()]
	console.info('text-icons-components ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `P Q`. The client may draw these characters differently using the icon font.
