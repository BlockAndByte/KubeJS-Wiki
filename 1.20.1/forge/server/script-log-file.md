---
title: "Find the log for a script folder"
topic_id: core.server.script-log-file
kind: reference
folders:
  - server_scripts
---

`console.scriptType.getLogFile()` identified `startup.log`, `server.log` and `client.log` for `startup_scripts`, `server_scripts` and `client_scripts` respectively. Look under `logs/kubejs`. The `isStartup()`, `isServer()` and `isClient()` checks distinguished all three contexts.
