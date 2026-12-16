---
layout: wiki
title: "Create integer tags"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the l result in tag.
	const tag = NBT.compoundTag({
		byte: NBT.byteTag(7),
		b: NBT.b(7),
		short: NBT.shortTag(7),
		s: NBT.s(7),
		int: NBT.intTag(7),
		i: NBT.i(7),
		long: NBT.longTag(7),
		l: NBT.l(7)
	})
	console.info('nbt-integers ' + tag.toString())
})
```

## What it does

Each short alias produced the same NBT type as its long form. Byte, short and long values printed with `b`, `s` and `L`. Integers printed without a suffix.
