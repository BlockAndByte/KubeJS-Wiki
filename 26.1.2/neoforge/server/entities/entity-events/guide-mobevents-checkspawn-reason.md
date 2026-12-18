---
title: Read why a chicken spawned
topic_id: core.server.guide-mobevents-checkspawn-reason
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-checkspawn-reason.example
section: Server scripts
related:
  - core.server.guide-mobevents-death-entity
  - core.server.guide-mobevents-checkspawn-worldgen
  - core.server.spawn-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read why a chicken spawned = ' + event.type.name())
})
```

## What it does

The spawn reason was `COMMAND` for a chicken spawned with that reason. Other spawn paths can produce different values.
