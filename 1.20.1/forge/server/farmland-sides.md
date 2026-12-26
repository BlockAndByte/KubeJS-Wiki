---
title: "Choose where to detect trampled farmland"
topic_id: core.server.farmland-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.farmland-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/farmland-sides.js`

The counters stay in memory. The excerpt does not print or reproduce the separate client measurements.

## Syntax

`BlockEvents.farmlandTrampled(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `BlockEvents.farmlandTrampled` fires. |

`BlockEvents.farmlandTrampled(callback)` increments a server counter. The client observation came from a separate check.

## Example

```javascript
// Choose where to detect trampled farmland.
let check = 0,
	joined = 0,
	soil = 0
// Count server trample events.
BlockEvents.farmlandTrampled(event => soil++)
```

## What it does

After a player landed on farmland, both sides saw dirt at that position. Only the server received the trample callback.
