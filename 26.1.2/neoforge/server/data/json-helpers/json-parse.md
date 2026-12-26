---
title: Read JSON text
topic_id: core.server.json-parse
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-parse.example
section: Server scripts
related:
  - core.server.json-copy
  - core.server.json-number
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`JsonIO.parse(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `raw` | Input string to parse. |

`JsonIO.parseRaw(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `raw` | Input string to parse. |

Use `JsonIO.parse(text)` for direct field access and `JsonIO.parseRaw(text)` for the JSON element passed to the formatting helpers.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the raw identifier for use below.
	const raw = '{"item":"minecraft:diamond_hoe","count":1}'
	// Parse the input as a JSON element.
	const value = JsonIO.parseRaw(raw)
	console.info(
		'json-parse ' +
			[
				JsonIO.parse(raw).item,
				JsonIO.toObject(value).count,
				JsonIO.toString(value),
				JsonIO.toPrettyString(value).includes('\n')
			].join(' / ')
	)
})
```

## What it does

Parses the item ID and count, converts the raw JSON back to a compact string and checks that the pretty version contains a line break.
