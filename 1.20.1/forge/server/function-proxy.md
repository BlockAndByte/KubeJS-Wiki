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

`kubejs/server_scripts/function-proxy.js`

## Syntax

`U.makeFunctionProxy(scriptType, interface, callback)` wraps the callback in a Java interface for that script environment.

## Example

```javascript
// Adapt a callback to a Java supplier.
ServerEvents.loaded(event => {
	// Load the proxy factory.
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Load the Java supplier interface.
	const Supplier = Java.loadClass('java.util.function.Supplier')
	let count = 0
	// Adapt a callback to a Java supplier.
	const proxy = U.makeFunctionProxy(console.scriptType, Supplier, () => ++count)
	console.info(
		'calls ' +
			[count, Number(proxy.get()), Number(proxy.get()), count].join('/')
	)
})
```

## What it does

Calling `UtilsJS.makeFunctionProxy(console.scriptType, Supplier, callback)` created a Java supplier. The callback first ran when `get()` was called. Two calls returned 1 and 2 from the same counter.
