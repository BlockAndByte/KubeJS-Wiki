---
title: Parse numbers with a fallback
topic_id: core.server.string-number
kind: guide
folders:
  - server_scripts
examples:
  - core.server.string-number.example
section: Server scripts
related:
  - core.server.string-event
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`StringUtils.parseInt(value, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'42'` | Text to convert into an integer. |
| `fallback` | `-1` | Value used when the requested entry is missing. |

Runs when the server finishes loading.

`StringUtils.parseInt('42', -1)` Input, fallback.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'string-number ' +
			// Input, fallback.
			(StringUtils.parseInt('42', -1) +
				' ' +
				// Input, fallback.
				StringUtils.parseLong('5000', -1) +
				' ' +
				// Input, fallback.
				StringUtils.parseFloat('1.25', -1) +
				' ' +
				// Input, fallback.
				StringUtils.parseDouble('oops', -1))
	)
})
```

## What it does

Parses the first three strings as numbers. The invalid double returns the supplied fallback of −1.
