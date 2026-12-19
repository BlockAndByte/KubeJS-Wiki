---
title: "Read persistent data after a restart"
topic_id: core.server.persist-across-restarts
kind: reference
folders:
  - server_scripts
---

Use `server.persistentData` for a shared value and `level.persistentData` for a value specific to a dimension. After a clean shutdown and restart, the server retained the integer 17. The same key on the Overworld and Nether retained two different strings. A saved pig also kept its own integer and its disabled AI setting.
