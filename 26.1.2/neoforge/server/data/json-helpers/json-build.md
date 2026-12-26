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

## Syntax

`JsonUtils.primitiveOf(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `3` | Input to convert to a JSON primitive. |

`JsonUtils.primitiveOf(value)` wraps a single value. Use `arrayOf` for an ordered list and `objectOf` for named fields.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Wrap the number 3 as a JSON primitive.
	const n = JsonUtils.primitiveOf(3)
	// Build an array with two item names.
	const a = JsonUtils.arrayOf(['stick', 'diamond'])
	// Build an object with a count field.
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
