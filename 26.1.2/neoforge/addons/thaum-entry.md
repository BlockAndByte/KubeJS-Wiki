---
title: Build a research gate
topic_id: addon.kubethaum.thaum-entry
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-entry.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Create a research condition for Alumentum.

```javascript
// Create a research condition for Alumentum.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	const gate = Thaumaturge.gate('thaumaturge:alumentum')
	console.info('Gate entry ' + String(gate))
})
```

## What it does

Only the research entry appears in the condition. This creates data without applying it to a recipe.
