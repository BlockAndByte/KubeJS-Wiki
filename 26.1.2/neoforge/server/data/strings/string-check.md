---
title: Check numeric parsing
topic_id: core.server.string-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.string-check.example
section: Server scripts
related:
  - core.server.guide-patterns-flag-i
  - core.server.guide-patterns-roundtrip
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `.success` from each `StringUtils.tryParse…` result to check whether the input is a valid number of the requested type.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'string-check ' +
			(StringUtils.tryParseInt('2').success +
				' ' +
				StringUtils.tryParseLong('bad').success +
				' ' +
				StringUtils.tryParseFloat('3.5').success +
				' ' +
				StringUtils.tryParseDouble('bad').success)
	)
})
```

## What it does

The `.success` property distinguishes valid integer and float strings from the invalid long and double inputs.
