---
title: Read a JSON number
topic_id: core.server.json-number
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-number.example
section: Server scripts
related:
  - core.server.json-hash
  - core.server.json-copy
  - core.server.json-parse
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`JsonIO.parseRaw(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'42'` | Input string to parse. |

`JsonIO.parseRaw(text)` reads the number as a JSON element. Compare `toPrimitive` and `toArray` on the same element.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the JSON number 42.
	const number = JsonIO.parseRaw('42')
	console.info(
		'json-number ' + [JsonIO.toPrimitive(number), JsonIO.toArray(number).size()].join(' / ')
	)
})
```

## What it does

Reads the primitive number 42. Converting it to an array yielded one element.
