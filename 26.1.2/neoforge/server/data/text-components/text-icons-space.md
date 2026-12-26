---
title: Insert a small space
topic_id: core.server.text-icons-space
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-space.example
section: Server scripts
related:
  - core.server.text-tag
  - core.server.text-structure
  - core.server.text-join
  - core.server.text-icons-status
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`TextIcons.smallSpace()`

Read `.string` on the components returned by `TextIcons.smallSpace()`. The log shows the underlying characters.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Collect the icon components in log order.
	const icons = [TextIcons.smallSpace()]
	console.info('text-icons-space ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `.`. The client may draw these characters differently using the icon font.
