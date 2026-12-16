---
layout: wiki
title: "Check whether a mod is loaded"
section: Verification tools
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `Platform.isLoaded(modId)` to guard script code that depends on an optional mod. Pass its loader mod ID.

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
