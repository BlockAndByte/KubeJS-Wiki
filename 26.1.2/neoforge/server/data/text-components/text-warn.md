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

## Syntax

`Text.info(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Ready'` | Text to display. |

`Text.warn(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Check'` | Text to display. |

Compare `Text.info(message)` and `Text.warn(message)` by reading the resulting component strings.

## Example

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
