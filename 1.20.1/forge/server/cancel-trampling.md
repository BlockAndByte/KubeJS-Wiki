---
title: "Keep farmland from turning to dirt"
topic_id: core.server.cancel-trampling
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-trampling.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-trampling.js`

## Syntax

`BlockEvents.farmlandTrampled(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `e => { … }` | Runs when `BlockEvents.farmlandTrampled` fires. |

`e.cancel()`

## Example

```javascript
// Keep farmland from turning to dirt.
let blocked = true
let calls = []
function check(e, key) {
	calls.push(key)
	if (blocked) e.cancel()
}
// Keep farmland from turning to dirt.
BlockEvents.farmlandTrampled(e => check(e, 'soil'))
```

## What it does

Cancel BlockEvents.farmlandTrampled to preserve the tilled block. A fresh block lookup after the same uncanceled fall returned dirt.
