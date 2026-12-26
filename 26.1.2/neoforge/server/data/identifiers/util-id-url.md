---
title: Encode an identifier for a URL
topic_id: core.server.util-id-url
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-url.example
section: Server scripts
related:
  - core.server.util-id-kjs
  - core.server.util-id-mc
  - core.server.util-id-default
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.url(url)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `url` | `'minecraft:block/stone'` | Address to convert into a URL. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-url ' + ID.url('minecraft:block/stone'))
})
```

## What it does

The encoded result is `minecraft/block%2Fstone`. The embedded slash becomes `%2F`.
