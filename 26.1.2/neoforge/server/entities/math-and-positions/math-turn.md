---
title: Approach a target angle
topic_id: core.server.math-turn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.math-turn.example
section: Server scripts
related:
  - core.server.math-blockbox
  - core.server.math-angle
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`KMath.approach(1, 10, 3)` Current, target, speed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'math-turn ' +
			// Current, target, speed.
			(KMath.approach(1, 10, 3) +
				' ' +
				// Current, target, speed.
				KMath.approachDegrees(350, 10, 5) +
				' ' +
				// Current, target, max.
				KMath.rotateIfNecessary(20, 60, 10))
	)
})
```

## What it does

The linear step moves from 1 to 4. The angular step moves from 350 to 355 toward 10. `rotateIfNecessary` returns 50 in the last example.
