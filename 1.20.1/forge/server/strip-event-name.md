---
title: "Convert an ID to an event name"
topic_id: core.server.strip-event-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.strip-event-name.example1
---

Look for `strip-event-name` in the log.

Save this in `kubejs/server_scripts/strip-event-name.js`. Start the server.

## Syntax

`Helpers.stripEventName(text)` operates on a string. The companion call accepts a resource ID.

## Example

```javascript
// Convert an ID to an event name.
ServerEvents.loaded(event => {
	// Load the ID helpers.
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Use a path with a slash and hyphen.
	const key = 'minecraft:tools/diamond-hoe'
	console.info(
		'strip-event-name events ' +
			[Helpers.stripEventName(key), Helpers.stripIdForEvent(Utils.id(key))].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.stripEventName('minecraft:tools/diamond-hoe')` returns `minecraft.tools.diamond_hoe`. For a resource location object, `Helpers.stripIdForEvent()` gives the same result.
