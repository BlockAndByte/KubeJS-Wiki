---
title: "Detect a Game Stages grant"
topic_id: core.server.gamestages-stage-added
kind: guide
folders:
  - server_scripts
examples:
  - core.server.gamestages-stage-added.example1
---

Requires Game Stages 15.0.2 and Bookshelf 20.2.15.

Save this in `kubejs/server_scripts/gamestages-stage-added.js`. Start the server.

```javascript
// Listen for a player receiving the gardener stage.
GameStageEvents.stageAdded('gardener', event => {
	console.info('CORE1201 added ' + event.stage + '/' + event.player.username + ' END')
})
```

## What it does

When Game Stages grants `gardener`, the server logs the stage name and the player who received it. Granting a different stage did not trigger this listener. The stage must be absent before it can be added.
