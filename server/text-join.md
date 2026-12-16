---
layout: wiki
title: "Join text components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-join ' +
			(Text.join(Text.of('A'), Text.of('B')).getString() +
				' / ' +
				Text.joinSep(', ', [Text.of('Diamond'), Text.of('Stick')]).getString())
	)
})
```

## What it does

`join` joins adjacent components. `joinSep` inserts a separator between components.

## Issues

> Passing an array of plain strings to `joinSep` caused a component conversion error. Wrap each entry with `Text.of` as shown.
