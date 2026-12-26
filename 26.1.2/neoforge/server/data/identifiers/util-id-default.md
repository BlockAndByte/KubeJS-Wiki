---
title: Expand an unqualified identifier
topic_id: core.server.util-id-default
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-default.example
section: Server scripts
related:
  - core.server.util-id-mc
  - core.server.util-id-url
  - core.server.util-id-namespace
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.string(string)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `string` | `'diamond_hoe'` | Resource path to convert to a string identifier. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-default ' + ID.string('diamond_hoe'))
})
```

## What it does

Adds `minecraft` when the input has no namespace. The result is `minecraft:diamond_hoe`.
