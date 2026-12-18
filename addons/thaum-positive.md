---
layout: wiki
title: "Keep a positive research gate"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Check how the gate handles an explicit false flag.

```javascript
// Check how the gate handles an explicit false flag.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	const gate = Thaumaturge.gate('thaumaturge:alumentum', 0, false)
	console.info('Gate positive ' + String(gate))
})
```

## What it does

Stage zero remains present. The false negate flag is omitted. This creates data without applying it to a recipe.
