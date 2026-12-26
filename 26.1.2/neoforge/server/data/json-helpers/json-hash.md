---
title: Compare JSON hashes
topic_id: core.server.json-hash
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-hash.example
section: Server scripts
related:
  - core.server.json-build
  - core.server.json-copy
  - core.server.json-number
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`JsonIO.getJsonHashBytes(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `value` | JSON data to hash. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the raw identifier for use below.
	const raw = '{"item":"minecraft:diamond_hoe","count":1}'
	// Parse the input as a JSON element.
	const value = JsonIO.parseRaw(raw)
	console.info(
		'json-hash ' +
			[
				JsonIO.getJsonHashBytes(value).length,
				JsonIO.getJsonHashString(value) === JsonIO.getJsonHashString(JsonIO.parseRaw(raw)),
				JsonIO.getJsonHashString(value) === JsonIO.getJsonHashString(JsonIO.parseRaw('42'))
			].join(' / ')
	)
})
```

## What it does

Two parses of the same input returned equal hash strings. Replacing the object with a number changed the result. `getJsonHashBytes` returned 41 bytes for this input.
