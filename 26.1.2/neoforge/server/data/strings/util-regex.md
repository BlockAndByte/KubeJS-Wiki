---
title: Match a string pattern
topic_id: core.server.util-regex
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-regex.example
section: Server scripts
related:
  - core.server.string-case
  - core.server.string-event
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.regex(regex).matcher(value).matches()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `regex` | `'hoe'` | Pattern to compile as a regular expression. |
| `value` | `'HOE'` | Value to check with `matcher`. |

`Utils.regex(pattern, flags).matcher(value).matches()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `pattern` | `'hoe'` | Pattern used to select matching entries. |
| `flags` | `2` | Matching options for the regular expression. |
| `value` | `'HOE'` | Value to check with `matcher`. |

`Utils.regex(pattern, flags)` accepts a numeric flag mask. Omit the second argument for the plain pattern or pass `2` for case-insensitive matching.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-regex ' +
			(Utils.regex('hoe').matcher('HOE').matches() +
				' / ' +
				// Pattern, flags.
				Utils.regex('hoe', 2).matcher('HOE').matches())
	)
})
```

## What it does

The plain pattern distinguishes case. Passing flag `2` makes the same pattern match uppercase `HOE`.
