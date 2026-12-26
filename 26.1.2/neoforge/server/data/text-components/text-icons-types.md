---
title: Build resource labels
topic_id: core.server.text-icons-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-types.example
section: Server scripts
related:
  - core.server.text-special
  - core.server.text-warn
  - core.server.text-icons-status
  - core.server.text-clear-color
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`TextIcons.logo()`

`TextIcons.id()`

`TextIcons.tag()`

`TextIcons.fire()`

Read `.string` on the components returned by `TextIcons.logo()`, `TextIcons.id()`, `TextIcons.tag()`, `TextIcons.fire()`. The log shows the underlying characters.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Collect the icon components in log order.
	const icons = [TextIcons.logo(), TextIcons.id(), TextIcons.tag(), TextIcons.fire()]
	console.info('text-icons-types ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `K D T F`. The client may draw these characters differently using the icon font.
