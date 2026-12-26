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

`kubejs/server_scripts/check-spawn.js`

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

The target selects pigs. The script starts in `pass` mode. The `cancel` and `success` branches describe separate checks. Only one mode runs at a time.

## Example

```javascript
// Check spawn cancellation.
let action = 'pass'
// The first argument selects the entity type. The function handles matching events.
EntityEvents.checkSpawn('minecraft:pig', event => {
	console.info('spawn ' + event.type + '/' + event.entity.type)
	if (action === 'cancel') event.cancel()
	if (action === 'success') event.success()
})
```

## What it does

The Forge finalization check delivered a pig and spawn type `NATURAL` to `EntityEvents.checkSpawn`. The test explicitly called the Forge hook, then tried to add the pig to the level.

## Issues

> In this build with Architectury 9.2.14, letting the callback return normally and calling `event.cancel()` both allowed insertion. Calling `event.success()` set the spawn cancellation flag and blocked insertion. This check covers the Forge finalization path only.
