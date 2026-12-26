---
title: Read and format a UUID
topic_id: core.server.util-uuid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-uuid.example
section: Server scripts
related:
  - core.server.util-id-namespace
  - core.server.util-id-path
  - core.server.util-id-short
  - core.server.util-id-reduce
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`UUID.fromString(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'12345678-1234-1234-1234-123456789abc'` | Input string to parse. |

`UUID.toString(uuid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `uuid` | `UUID.fromString('12345678-1234-1234-1234-123456789abc')` | Unique identifier to format as text. |

`UUID.fromString(text)` reads the hyphenated input. `UUID.toString(uuid)` formats the parsed value in compact form.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-uuid ' + UUID.toString(UUID.fromString('12345678-1234-1234-1234-123456789abc'))
	)
})
```

## What it does

Parses a hyphenated UUID and prints a compact 32-character value without hyphens.
