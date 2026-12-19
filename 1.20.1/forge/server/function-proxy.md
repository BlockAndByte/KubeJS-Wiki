---
title: "Adapt a callback to a Java supplier"
topic_id: core.server.function-proxy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.function-proxy.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/function-proxy.js`

```javascript
// Adapt a callback to a Java supplier.
ServerEvents.loaded(event => {
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const Supplier = Java.loadClass('java.util.function.Supplier')
	let count = 0
	// Adapt a callback to a Java supplier.
	const proxy = U.makeFunctionProxy(console.scriptType, Supplier, () => ++count)
	console.info(
		'CORE1201 calls ' +
			[count, Number(proxy.get()), Number(proxy.get()), count].join('/') +
			' END'
	)
})
```

## What it does

Calling `UtilsJS.makeFunctionProxy(console.scriptType, Supplier, callback)` created a Java supplier. The callback first ran when `get()` was called. Two calls returned 1 and 2 from the same counter.
