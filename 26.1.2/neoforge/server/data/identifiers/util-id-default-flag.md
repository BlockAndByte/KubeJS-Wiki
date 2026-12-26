---
title: Choose a default namespace with a flag
topic_id: core.server.util-id-default-flag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-default-flag.example
section: Server scripts
related:
  - core.server.util-id-resource
  - core.server.util-id-key
  - core.server.util-id-kjs
  - core.server.util-id-mc
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.of(path, defaultToKubeJS)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `'garden'` | Resource name without a namespace. |
| `defaultToKubeJS` | `true` | True uses `kubejs` as the default namespace. False uses `minecraft`. |

Runs when the server finishes loading.

`ID.of('garden', true)` Resource name, default to kubejs (true) or minecraft (false).

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Resource name, default to kubejs (true) or minecraft (false).
	console.info('util-id-default-flag ' + (ID.of('garden', true) + ' / ' + ID.of('garden', false)))
})
```

## What it does

With `true` the default namespace is `kubejs`. With `false` it is `minecraft`.
