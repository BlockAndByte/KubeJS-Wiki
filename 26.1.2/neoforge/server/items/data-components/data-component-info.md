---
title: Read the component value type
topic_id: core.server.data-component-info
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-info.example
section: Server scripts
related:
  - core.server.guide-parts-read
  - core.server.guide-parts-default
  - core.server.stack-reset-components
  - core.server.data-component-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.getTypeInfo('minecraft:damage')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info('data-component-info ' + Components.getTypeInfo('minecraft:damage').toString())
})
```

## What it does

The damage value type is `java.lang.Integer`.
