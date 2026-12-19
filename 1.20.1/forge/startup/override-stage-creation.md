---
title: "Choose player stage storage"
topic_id: core.startup.override-stage-creation
kind: reference
folders:
  - startup_scripts
---

The Java `Stages.overrideCreation` listener received a player with no stage store assigned. Setting `event.playerStages` to a new `TagWrapperStages(event.player)` installed the tag-backed store. This is an advanced startup hook.
