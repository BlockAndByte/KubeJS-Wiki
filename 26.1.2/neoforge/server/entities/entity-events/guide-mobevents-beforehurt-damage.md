---
title: Read the damage amount before a hit resolves
topic_id: core.server.guide-mobevents-beforehurt-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-beforehurt-damage.example
section: Server scripts
related:
  - core.server.guide-mobevents-checkspawn-block
  - core.server.guide-mobevents-afterhurt-damage
  - core.server.guide-mobevents-afterhurt-source
  - core.server.guide-mobevents-beforehurt-source
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Watch the server log when a pig takes damage.

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
// Filter, event handler.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info('Read the damage amount before a hit resolves = ' + event.damage)
})
```

## What it does

Logs the amount at this stage of the event. A separate handler had reduced the hit to 1, so this callback read `1`. This example only reads the value.
