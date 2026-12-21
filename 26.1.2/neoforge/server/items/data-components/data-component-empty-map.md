---
title: Use an empty component map
topic_id: core.server.data-component-empty-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-empty-map.example
section: Server scripts
related:
  - core.server.guide-parts-food
  - core.server.guide-parts-bucket
  - core.server.data-component-empty-patch
  - core.server.data-component-wrap
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.mapOrEmptyOf(null)`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info('data-component-empty-map ' + Components.mapOrEmptyOf(null).empty)
})
```

## What it does

A null input produced an empty map.
