---
layout: wiki
title: "Negate a research gate"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Build a negated condition for stage one.

```javascript
// Build a negated condition for stage one.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	const gate = Thaumaturge.gate('thaumaturge:alumentum', 1, true)
	console.info('Gate negative ' + String(gate))
})
```

## What it does

The condition includes both the stage and a true negate flag. This creates data without applying it to a recipe.
