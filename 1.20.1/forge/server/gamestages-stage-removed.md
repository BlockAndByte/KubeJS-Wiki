---
title: "Detect a Game Stages removal"
topic_id: core.server.gamestages-stage-removed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.gamestages-stage-removed.example1
---

Requires Game Stages 15.0.2 and Bookshelf 20.2.15.

Save this in `kubejs/server_scripts/gamestages-stage-removed.js`. Start the server.

## Syntax

`GameStageEvents.stageRemoved(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'gardener'` | Stage a player needs to access the selected entries. |
| `callback` | `event => { … }` | Runs when `GameStageEvents.stageRemoved` fires. |

`GameStageEvents.stageRemoved(stage, callback)` listens for removal. Give the player the stage before removing it.

## Example

```javascript
// Listen for a player losing the gardener stage.
GameStageEvents.stageRemoved('gardener', event => {
	console.info('removed ' + event.stage + '/' + event.player.username)
})
```

## What it does

Removing `gardener` from a player who had it logged the stage name and player name. Removing another stage did not trigger this listener. The player no longer had `gardener` after removal.
