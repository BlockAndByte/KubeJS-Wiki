---
title: Wrap a damage component
topic_id: core.server.data-component-wrap
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-wrap.example
section: Server scripts
related:
  - core.server.data-component-empty-map
  - core.server.data-component-empty-patch
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.tryWrapComponent('minecraft:damage', 6)` ID, value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-wrap ' +
			// ID, value.
			Components.tryWrapComponent('minecraft:damage', 6).orThrow.get()
	)
})
```

## What it does

The converted damage value unwraps to the integer 6.
