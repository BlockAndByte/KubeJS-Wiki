---
title: Build arithmetic labels
topic_id: core.server.text-icons-arithmetic
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-arithmetic.example
section: Server scripts
related:
  - core.server.text-icons-actions
  - core.server.text-icons-components
  - core.server.text-special
  - core.server.text-icons-types
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`TextIcons.plus()`

`TextIcons.minus()`

`TextIcons.tilde()`

Read `.string` on the components returned by `TextIcons.plus()`, `TextIcons.minus()`, `TextIcons.tilde()`. The log shows the underlying characters.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Collect the icon components in log order.
	const icons = [TextIcons.plus(), TextIcons.minus(), TextIcons.tilde()]
	console.info('text-icons-arithmetic ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `+ - ~`. The client may draw these characters differently using the icon font.
