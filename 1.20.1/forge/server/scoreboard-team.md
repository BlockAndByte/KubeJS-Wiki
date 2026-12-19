---
title: "Check a mob's scoreboard team"
topic_id: core.server.scoreboard-team
kind: reference
folders:
  - server_scripts
---

The pig's `teamId` was initially an empty string. After adding `String(pig.uuid)` to the sample team, `pig.isOnScoreboardTeam('sample')` returned true while a different team name returned false.
