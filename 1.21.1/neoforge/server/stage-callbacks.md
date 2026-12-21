---
title: "Check player stage changes"
topic_id: core.server.stage-callbacks
kind: reference
folders:
  - server_scripts
---

Check stage membership before retrying an operation. In a single-player world, adding a stage made the player a member and removing it cleared membership. Both changes took effect before the listener error appeared.

## Watching for a change

Use `PlayerEvents.tick` to compare `event.player.stages.has('orchard')` with the previous value for that player’s UUID. Save the first value without reporting a change. On later ticks, report only transitions and then store the new value. The check detected both adding the stage and removing it five ticks later. Changes that happen entirely between samples can be missed.

On a dedicated server, each of two players kept their own stage after reconnecting across a restart. Neither gained the other player’s stage.

## Issues

> On build 381, a matching `PlayerEvents.stageAdded` or `PlayerEvents.stageRemoved` listener triggered the error `You must specify which script type to post event to`. Changing a different stage without a matching listener succeeded. A failed notification does not mean the stage change failed.
