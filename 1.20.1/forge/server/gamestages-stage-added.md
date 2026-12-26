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

## Syntax

`GameStageEvents.stageAdded(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'gardener'` | Stage a player needs to access the selected entries. |
| `callback` | `event => { … }` | Runs when `GameStageEvents.stageAdded` fires. |

`GameStageEvents.stageAdded(stage, callback)` listens for the named stage. Grant the stage separately to trigger it.

## Example

```javascript
// Listen for a player receiving the gardener stage.
GameStageEvents.stageAdded('gardener', event => {
	console.info('added ' + event.stage + '/' + event.player.username)
})
```

## What it does

When Game Stages grants `gardener`, the server logs the stage name and the player who received it. Granting a different stage did not trigger this listener. The stage must be absent before it can be added.
