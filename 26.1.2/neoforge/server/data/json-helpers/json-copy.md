---
title: Copy a JSON object
topic_id: core.server.json-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-copy.example
section: Server scripts
related:
  - core.server.json-build
  - core.server.json-hash
  - core.server.json-number
  - core.server.json-parse
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`JsonUtils.copy(original)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `original` | `original` | Original data to duplicate. |

`JsonUtils.copy(original)` gives the example a separate object. Changing its `count` field leaves the source object alone.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the raw identifier for use below.
	const raw = '{"item":"minecraft:diamond_hoe","count":1}'
	// Store the from string result in original.
	const original = JsonUtils.fromString(raw)
	// Copy the object before editing the count.
	const copy = JsonUtils.copy(original)
	// Property, value.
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
