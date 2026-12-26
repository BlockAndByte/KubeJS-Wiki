---
title: Build status labels
topic_id: core.server.text-icons-status
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-status.example
section: Server scripts
related:
  - core.server.text-warn
  - core.server.text-icons-types
  - core.server.text-clear-color
  - core.server.text-click-file
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`TextIcons.yes()`

`TextIcons.no()`

`TextIcons.warn()`

`TextIcons.error()`

`TextIcons.info()`

Read `.string` on the components returned by `TextIcons.yes()`, `TextIcons.no()`, `TextIcons.warn()`, `TextIcons.error()`, `TextIcons.info()`. The log shows the underlying characters.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Collect the icon components in log order.
	const icons = [
		TextIcons.yes(),
		TextIcons.no(),
		TextIcons.warn(),
		TextIcons.error(),
		TextIcons.info()
	]
	console.info('text-icons-status ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `Y X W ! I`. The client may draw these characters differently using the icon font.
