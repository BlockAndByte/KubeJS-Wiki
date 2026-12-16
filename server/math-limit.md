---
layout: wiki
title: "Limit and round numbers"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'math-limit ' +
			(KMath.floor(-1.5) +
				' ' +
				KMath.ceil(-1.5) +
				' ' +
				KMath.clamp(12, 0, 10) +
				' ' +
				KMath.isPowerOfTwo(8) +
				' ' +
				KMath.isPowerOfTwo(9))
	)
})
```

## What it does

Rounds −1.5 down and up, limits 12 to the range 0–10, and checks whether 8 and 9 are powers of two.
