---
layout: wiki
title: "Set a copper waxing target"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set waxable using the values below.
	event.setWaxable('minecraft:copper_block', 'minecraft:waxed_exposed_copper')
})
```

## What it does

Sets the copper block waxing target to waxed exposed copper.
