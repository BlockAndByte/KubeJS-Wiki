---
layout: wiki
title: "Repeat a random sequence"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the new random result in a.
	const a = Utils.newRandom(42)
	// Store the new random result in b.
	const b = Utils.newRandom(42)
	console.info(
		'util-random ' +
			(a.nextInt(100) +
				' / ' +
				b.nextInt(100) +
				' / ' +
				Utils.getRandom().nextInt(1) +
				' / ' +
				Utils.randomOf(a, ['stick']))
	)
})
```

## What it does

Two generators seeded with 42 returned the same first number. A bound of one only allows zero. Picking from a one-entry list returned that entry.
