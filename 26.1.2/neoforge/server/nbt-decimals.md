---
title: Create decimal tags
topic_id: core.server.nbt-decimals
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-decimals.example
section: Server scripts
related:
  - core.planned.server-restart-data
  - core.server.nbt-convert
  - core.server.nbt-integers
  - core.server.guide-quotes-id
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the d result in tag.
	const tag = NBT.compoundTag({
		float: NBT.floatTag(1.5),
		f: NBT.f(1.5),
		double: NBT.doubleTag(1.5),
		d: NBT.d(1.5)
	})
	console.info('nbt-decimals ' + tag.toString())
})
```

## What it does

The float forms printed `1.5f`. The double forms printed `1.5d`.
