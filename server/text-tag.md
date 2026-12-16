---
layout: wiki
title: "Format text from a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-tag ' +
			(Text.ofTag(NBT.stringTag('Diamond')).getString() +
				' / ' +
				Text.prettyPrintNbt(NBT.compoundTag({ count: 3 })).getString())
	)
})
```

## What it does

Reads **Diamond** from a string tag and formats the compound as text. The numeric literal appears as `3.0d`.
