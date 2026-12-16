---
layout: wiki
title: "Match a string pattern"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-regex ' +
			(Utils.regex('hoe').matcher('HOE').matches() +
				' / ' +
				Utils.regex('hoe', 2).matcher('HOE').matches())
	)
})
```

## What it does

The plain pattern distinguishes case. Passing flag `2` makes the same pattern match uppercase `HOE`.
