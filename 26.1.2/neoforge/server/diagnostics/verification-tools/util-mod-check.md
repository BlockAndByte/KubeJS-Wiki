---
title: Compare installed and missing mod IDs
topic_id: core.server.util-mod-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-check.example
section: Server scripts
related:
  - core.verification.check-whether-a-mod-is-loaded
  - core.server.util-mod-list
  - core.server.util-mod-info
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Platform.isLoaded(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs'` | Mod ID to check against the loaded mod list. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-mod-check ' +
			(Platform.isLoaded('kubejs') + ' / ' + Platform.isLoaded('missing_example'))
	)
})
```

## What it does

The installed `kubejs` ID matched. The missing example ID did not.
