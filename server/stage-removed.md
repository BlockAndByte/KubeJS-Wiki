---
layout: wiki
title: "Inspect a stage removal"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.stageRemoved with the callback below.
PlayerEvents.stageRemoved('example_stage', event => {
	console.info(
		'Stage removed ' +
			event.getStage() +
			' ' +
			event.getEntity().getName().getString() +
			' has=' +
			event.getPlayerStages().has(event.getStage())
	)
})
```

## What it does

Reads the stage ID, player name and membership when the callback receives an event for `example_stage`. With explicit server-side dispatch in the test harness, the membership check returned `false`. Registering this listener alone does not change a stage.

## Issues

> On KubeJS 26.1.2-8.0.8, ordinary `player.stages.remove(...)` changed membership but raised `You must specify which script type to post event to`. The listener did not run through that path. Check membership directly with `player.stages.has('example_stage')` before relying on it.
