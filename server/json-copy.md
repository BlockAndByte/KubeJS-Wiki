---
layout: wiki
title: "Copy a JSON object"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the raw identifier for use below.
	const raw = '{"item":"minecraft:diamond_hoe","count":1}'
	// Store the from string result in original.
	const original = JsonUtils.fromString(raw)
	// Store the copy result in copy.
	const copy = JsonUtils.copy(original)
	copy.addProperty('count', 2)
	console.info(
		'json-copy ' +
			[
				JsonUtils.toString(original),
				JsonUtils.toString(copy),
				JsonUtils.toObject(copy).count
			].join(' / ')
	)
})
```

## What it does

Changes the copy’s count to two. The original JSON still held one. This edits a JSON field only.
