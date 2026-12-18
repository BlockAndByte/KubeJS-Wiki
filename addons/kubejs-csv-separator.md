---
layout: wiki
title: "Check the CSV separator"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Read a line containing semicolons.

```javascript
// Run once on the first player tick after the script loads.
let separatorChecked = false

// Read a line containing semicolons.
PlayerEvents.tick(event => {
	if (separatorChecked) return
	separatorChecked = true
	// Read a semicolon as part of the field.
	const row = CsvIO.parse('item;count\nminecraft:stick;4').get(0)
	console.info('One column ' + row.get('item;count'))
})
```

## What it does

The parser uses commas. Both the header and the data remain single fields here.
