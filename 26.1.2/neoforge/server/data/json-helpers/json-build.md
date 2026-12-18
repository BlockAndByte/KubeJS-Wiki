---
title: Build JSON values
topic_id: core.server.json-build
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-build.example
section: Server scripts
related:
  - core.server.json-hash
  - core.server.json-copy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the primitive of result in n.
	const n = JsonUtils.primitiveOf(3)
	// Store the array of result in a.
	const a = JsonUtils.arrayOf(['stick', 'diamond'])
	// Store the object of result in obj.
	const obj = JsonUtils.objectOf({ count: 1 })
	console.info(
		'json-build ' +
			[
				JsonUtils.toPrimitive(n),
				a.size(),
				JsonUtils.toString(obj),
				JsonUtils.toPrettyString(JsonUtils.of({ value: 1 })).includes('\n')
			].join(' / ')
	)
})
```

## What it does

Creates a primitive, an array and an object. Reads back the number, array size and object and checks for a line break in the formatted output.
