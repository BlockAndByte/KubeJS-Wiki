---
title: Format text from a tag
topic_id: core.server.text-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-tag.example
section: Server scripts
related:
  - core.server.text-literal
  - core.server.text-icons-space
  - core.server.text-structure
  - core.server.text-lore
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-tag ' +
			(Text.ofTag(NBT.stringTag('Diamond')).string +
				' / ' +
				Text.prettyPrintNbt(NBT.compoundTag({ count: 3 })).string)
	)
})
```

## What it does

Reads **Diamond** from a string tag and formats the compound as text. The numeric literal appears as `3.0d`.
