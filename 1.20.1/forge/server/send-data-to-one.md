---
title: "Send data to one player"
topic_id: core.server.send-data-to-one
kind: reference
folders:
  - server_scripts
---

Calling `player.sendData('personal', {value: 47})` sent 47 to the selected player. A second connected client listening on the same channel received no personal value. Each client reported its own result back to the server.
