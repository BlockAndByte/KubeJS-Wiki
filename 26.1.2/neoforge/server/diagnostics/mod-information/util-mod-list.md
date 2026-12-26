---
title: Check the loaded mod map
topic_id: core.server.util-mod-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-list.example
section: Server scripts
related:
  - core.server.util-mod-info
  - core.server.util-mod-id
  - core.server.util-mod-name
  - core.server.util-mod-version
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Platform.mods.containsKey(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft'` | Value to check with `containsKey`. |

Read `Platform.mods.containsKey('minecraft')` when the server loads. Use the mod ID as the lookup key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-list ' + Platform.mods.containsKey('minecraft'))
})
```

## What it does

Checks the mod map for `minecraft`. The key was present.
