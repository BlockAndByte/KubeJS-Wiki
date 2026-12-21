---
title: "Check player stage changes"
topic_id: core.server.stage-callbacks
kind: reference
folders:
  - server_scripts
---

Check stage membership before retrying an operation. In a single-player world, adding a stage made the player a member and removing it cleared membership. Both changes took effect before the listener error appeared.

## Issues

> On build 381, a matching `PlayerEvents.stageAdded` or `PlayerEvents.stageRemoved` listener triggered the error `You must specify which script type to post event to`. Changing a different stage without a matching listener succeeded. A failed notification does not mean the stage change failed.
