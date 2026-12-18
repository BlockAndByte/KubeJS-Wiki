---
layout: wiki
title: "Select a research stage"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Build an Alumentum condition for stage one.

```javascript
// Build an Alumentum condition for stage one.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	const gate = Thaumaturge.gate('thaumaturge:alumentum', 1)
	console.info('Gate stage ' + String(gate))
})
```

## What it does

The stage field contains one. This creates data without applying it to a recipe.
