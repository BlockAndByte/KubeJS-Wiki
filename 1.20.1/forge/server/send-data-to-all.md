---
title: "Send data to every connected player"
topic_id: core.server.send-data-to-all
kind: reference
folders:
  - server_scripts
---

Calling `server.sendData('all_players', {value: 14})` delivered 14 once to each of two clients. Use a client-side `NetworkEvents.dataReceived` listener for that channel.
