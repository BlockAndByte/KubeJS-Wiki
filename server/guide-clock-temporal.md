---
layout: wiki
title: "Read a temporal amount"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info('Read a temporal amount = ' + Time.wrapTemporalAmount('2s').toString())
})
```

## What it does

The temporal amount for `2s` prints as `PT2S`, the ISO duration for two seconds.
