---
layout: wiki
title: "Check numeric parsing"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'string-check ' +
			(StringUtils.tryParseInt('2').isSuccess() +
				' ' +
				StringUtils.tryParseLong('bad').isSuccess() +
				' ' +
				StringUtils.tryParseFloat('3.5').isSuccess() +
				' ' +
				StringUtils.tryParseDouble('bad').isSuccess())
	)
})
```

## What it does

`isSuccess()` distinguishes valid integer and float strings from the invalid long and double inputs.
