---
title: Read stage membership in stageRemoved
limitation: On 8.0.8 the listener ran only when the event was dispatched explicitly during verification. Ordinary stage removal did not call it.
check_scope: Direct callback
topic_id: core.server.stage-removed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stage-removed.example
section: Server scripts
related:
  - core.server.respawn
  - core.server.stage-added
  - core.server.advancement
  - core.server.login
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.stageRemoved(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'example_stage'` | Name of the stage that activates this listener. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.stageRemoved` fires. |

`event.playerStages.has(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `event.stage` | Value to check with `has`. |

## Example

```javascript
// Handle PlayerEvents.stageRemoved with the callback below.
// Stage, event handler.
PlayerEvents.stageRemoved('example_stage', event => {
	console.info(
		'Stage removed ' +
			event.stage +
			' ' +
			event.entity.name.string +
			' has=' +
			event.playerStages.has(event.stage)
	)
})
```

## What it does

Logs the stage ID, player name and current membership for `example_stage`. The listener reads membership without changing it. The explicitly dispatched event reported `false`.

## Issues

> On KubeJS 26.1.2-8.0.9, calling `player.stages.remove('example_stage')` raised `You must specify which script type to post event to`. The callback produced no log line. A separate membership check after the error returned `false` on both 8.0.8 and 8.0.9. The client also reported a stage synchronization error.

> On KubeJS 26.1.2-8.0.8, ordinary `player.stages.remove(...)` changed membership but raised `You must specify which script type to post event to`. The listener did not run through that path. Check membership directly with `player.stages.has('example_stage')` before relying on it.
