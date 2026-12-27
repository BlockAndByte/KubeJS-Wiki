---
title: Find a creative tab
topic_id: core.server.util-tab
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tab.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Utils.findCreativeTab(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:tools_and_utilities'` | Identifies the entry. |

Runs when the server finishes loading.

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

## Related tasks

- [Edit the tab contents](../../../startup/items/creative-tabs/creative-tab-visibility.md)
