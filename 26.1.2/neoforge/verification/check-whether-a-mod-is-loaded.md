---
title: Check whether a mod is loaded
topic_id: core.verification.check-whether-a-mod-is-loaded
kind: troubleshooting
folders:
  - server_scripts
examples:
  - core.verification.check-whether-a-mod-is-loaded.example
section: Verification tools
related:
  - core.server.util-mod-check
  - core.server.util-mod-list
  - core.server.util-mod-info
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `Platform.isLoaded(modId)` to guard script code that depends on an optional mod. Pass its loader mod ID.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`Platform.isLoaded(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'betteradvancedtooltips'` | Mod ID to check against the loaded mod list. |

Runs while recipes are being built.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	if (Platform.isLoaded('betteradvancedtooltips')) {
		console.info('Better Advanced Tooltips is loaded')
	}
})
```

## What it does

Runs the guarded code when Better Advanced Tooltips is loaded. A missing mod ID returns false.
