---
title: "React when a stage is added"
topic_id: core.startup.stage-added
kind: reference
folders:
  - startup_scripts
---

The Java `Stages.added` listener saw `event.stage` equal to `potter` and found the stage present through `event.playerStages`. A duplicate add returned false. Neither the duplicate nor `addNoUpdate` fired the listener.
