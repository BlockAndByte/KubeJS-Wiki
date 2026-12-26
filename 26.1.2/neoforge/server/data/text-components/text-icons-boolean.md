---
title: Select an icon from a boolean
topic_id: core.server.text-icons-boolean
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-icons-boolean.example
section: Server scripts
related:
  - core.server.text-translatable
  - core.server.text-translate
  - core.server.text-click-copy
  - core.server.text-font
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`TextIcons.yes(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Selects the text component used for the boolean value. |

Read `.string` on the components returned by `TextIcons.yes(true)`, `TextIcons.yes(false)`. The log shows the underlying characters.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Collect the icon components in log order.
	const icons = [TextIcons.yes(true), TextIcons.yes(false)]
	console.info('text-icons-boolean ' + icons.map(icon => icon.string).join(' '))
})
```

## What it does

Reads the plain text behind the icon components. In the order shown, the log contains `Y X`. The client may draw these characters differently using the icon font.
