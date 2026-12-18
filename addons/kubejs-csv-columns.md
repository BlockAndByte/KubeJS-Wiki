---
layout: wiki
title: "Write CSV rows with different columns"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use KubeJS CSV to combine the fields from two records.

```javascript
// Build a CSV string from rows with different fields
const text = CsvIO.toString([
	{ item: 'minecraft:stick', count: 2 },
	{ item: 'minecraft:coal', enabled: true }
])
console.info(text)
```

## What it does

The header is `item,count,enabled`. The writer leaves missing cells blank. Parsing the output keeps an empty middle field but omits an empty final field.
