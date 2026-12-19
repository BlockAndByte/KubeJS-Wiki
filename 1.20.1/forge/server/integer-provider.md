---
title: "Set integer bounds"
topic_id: core.server.integer-provider
kind: guide
folders:
  - server_scripts
examples:
  - core.server.integer-provider.example1
---

Look for `CORE1201 integer-provider` in the log.

Save this in `kubejs/server_scripts/integer-provider.js`. Start the server.

```javascript
// Set integer bounds.
ServerEvents.loaded(event => {
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const a = H.intProviderOf(7)
	const b = H.intProviderOf([2, 6])
	const c = H.intProviderOf({ min: 3, max: 5 })
	console.info(
		'CORE1201 integer-provider ints ' +
			[a.minValue, a.maxValue, b.minValue, b.maxValue, c.minValue, c.maxValue].join(
				'/'
			) +
			' END'
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. Use `Helpers.intProviderOf(7)` for a fixed 7. The pair `[2, 6]` set bounds of 2 and 6. The object `{min: 3, max: 5}` set bounds of 3 and 5.
