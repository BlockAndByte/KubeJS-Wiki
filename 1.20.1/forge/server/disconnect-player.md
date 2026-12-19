---
title: "Disconnect a player with a reason"
topic_id: core.server.disconnect-player
kind: reference
folders:
  - server_scripts
---

Calling `player.kick(Text.of('Session finished'))` disconnected the selected test player. The server recorded the supplied reason and both sides received the logout event. Calling `player.kick()` without an argument used the default message, Kicked by an operator.
