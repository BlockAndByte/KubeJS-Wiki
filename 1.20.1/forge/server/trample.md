---
title: "Detect trampled farmland"
topic_id: core.server.trample
kind: guide
folders:
  - server_scripts
examples:
  - core.server.trample.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/trample.js`

## Syntax

`BlockEvents.farmlandTrampled(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `BlockEvents.farmlandTrampled` fires. |

The example reads `event.distance` from the callback parameter.

## Example

```javascript
// Detect trampled farmland.
BlockEvents.farmlandTrampled(event =>
	console.info('trample ' + event.distance)
)
```

## What it does

The farmland listener received a fall distance of three through `event.distance`. Looking up the position after the fall returned dirt. The event retained a fractional fall distance of 3.5 and identified the farmland and entity.
