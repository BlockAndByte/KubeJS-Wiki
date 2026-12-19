---
title: "Stop later packet listeners"
topic_id: core.server.cancel-data
kind: reference
folders:
  - server_scripts
---

Cancel NetworkEvents.dataReceived in the first server listener to skip the next listener on the same channel. The uncanceled packet reached both.
