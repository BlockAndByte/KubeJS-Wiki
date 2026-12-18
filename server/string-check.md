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

`isSuccess()` distinguishes valid integer and float strings from the invalid long and double inputs.
