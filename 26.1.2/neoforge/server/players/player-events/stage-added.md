---
title: Read stage membership in stageAdded
check_scope: Direct callback
topic_id: core.server.stage-added
kind: guide
checked_kubejs: 26.1.2-8.0.8
limitation: On 8.0.8 the listener ran only when the event was dispatched explicitly during verification. The separate 8.0.9 check covered stage synchronization only.
folders:
  - server_scripts
examples:
  - core.server.stage-added.example
section: Server scripts
related:
  - core.server.clone
  - core.server.respawn
  - core.server.stage-removed
  - core.server.advancement
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.stageAdded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'example_stage'` | Name of the stage that activates this listener. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.stageAdded` fires. |

`event.playerStages.has(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `event.stage` | Value to check with `has`. |

## Example

```javascript
// Handle PlayerEvents.stageAdded with the callback below.
// Stage, event handler.
PlayerEvents.stageAdded('example_stage', event => {
	console.info(
		'Stage added ' +
			event.stage +
			' ' +
			event.player.name.string +
			' has=' +
			event.playerStages.has(event.stage)
	)
})
```

## What it does

Logs the stage ID, player name and current membership for `example_stage`. The listener reads membership without changing it. The explicitly dispatched event reported `true`.

## Issues

> On KubeJS 26.1.2-8.0.9, calling `player.stages.add('example_stage')` raised `You must specify which script type to post event to`. The callback produced no log line. A separate membership check after the error returned `true` on both 8.0.8 and 8.0.9. The client also reported a stage synchronization error.

> On KubeJS 26.1.2-8.0.8, ordinary `player.stages.add(...)` changed membership but raised `You must specify which script type to post event to`. The listener did not run through that path. Check membership directly with `player.stages.has('example_stage')` before relying on it.

## KubeJS 26.1.2-8.0.9

The client received the replacement stage list during a Nether transfer and dropped the earlier stage. When the server collection changed before encoding, the packet still carried its original stage list. The direct membership change described under Issues failed to deliver the event.
