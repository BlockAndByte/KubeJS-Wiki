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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/trample.js`

```javascript
// Detect trampled farmland.
BlockEvents.farmlandTrampled(event =>
	console.info('CORE1201 trample ' + event.distance + ' END')
)
```

## What it does

The farmland listener received a fall distance of three through `event.distance`. Looking up the position after the fall returned dirt. The event retained a fractional fall distance of 3.5 and identified the farmland and entity.
