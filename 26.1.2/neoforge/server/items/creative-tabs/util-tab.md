---
title: Find a creative tab
topic_id: core.server.util-tab
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tab.example
section: Server scripts
related:
  - core.startup.creative-tab-contents
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Utils.findCreativeTab('minecraft:tools_and_utilities')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-tab ' +
			Utils.findCreativeTab('minecraft:tools_and_utilities').displayName.string
	)
})
```

## What it does

Reads the display name of the tools and utilities tab on the server.
