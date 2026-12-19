---
title: "Check spawn cancellation"
topic_id: core.server.check-spawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.check-spawn.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/check-spawn.js`

```javascript
// Check spawn cancellation.
let action = 'pass'
// Pass the event filter and callback.
EntityEvents.checkSpawn('minecraft:pig', event => {
	console.info('CORE1201 spawn ' + event.type + '/' + event.entity.type + ' END')
	if (action === 'cancel') event.cancel()
	if (action === 'success') event.success()
})
```

## What it does

The Forge finalization check delivered a pig and spawn type `NATURAL` to `EntityEvents.checkSpawn`. The test explicitly called the Forge hook, then tried to add the pig to the level.

## Issues

In this build with Architectury 9.2.14, letting the callback return normally and calling `event.cancel()` both allowed insertion. Calling `event.success()` set the spawn cancellation flag and blocked insertion. This check covers the Forge finalization path only.
