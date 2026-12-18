---
title: Inspect a stage addition
topic_id: core.server.stage-added
kind: guide
checked_kubejs: 26.1.2-8.0.8
limitation: The 8.0.8 check used explicit event dispatch. The 8.0.9 check covered synchronization only. Automatic callback delivery remains unconfirmed.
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

**Folder** [`kubejs/server_scripts/`](index.md)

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

Reads the stage ID, player name and membership when the callback receives an event for `example_stage`. With explicit server-side dispatch in the test harness, the membership check returned `true`. Registering this listener alone does not change a stage.

## Issues

> On KubeJS 26.1.2-8.0.8, ordinary `player.stages.add(...)` changed membership but raised `You must specify which script type to post event to`. The listener did not run through that path. Check membership directly with `player.stages.has('example_stage')` before relying on it.

## KubeJS 26.1.2-8.0.9

The stage synchronization packet kept its original stage list when the server collection changed before encoding. In a separate integrated test, the server sent one stage list before a Nether transfer and a replacement during the transition. After arrival, the client had the replacement stage and no longer had the first. This checks synchronization only. It does not establish when the callback fires.
