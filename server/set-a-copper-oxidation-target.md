---
layout: wiki
title: "Set a copper oxidation target"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set oxidizable using the values below.
	event.setOxidizable('minecraft:copper_block', 'minecraft:weathered_copper')
})
```

## What it does

Makes weathered copper the next oxidation stage in the copper block data-map entry.
