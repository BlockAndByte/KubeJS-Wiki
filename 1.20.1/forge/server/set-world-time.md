---
title: "Set elapsed game time"
topic_id: core.server.set-world-time
kind: reference
folders:
  - server_scripts
---

The server set daytime to 1,000 before calling `level.setTime(7000)`. The command `time query gametime` then reported 7,000 and `time query daytime` still reported 1,000.
