---
title: "Reply to a client message"
topic_id: core.server.receive-data
kind: reference
folders:
  - server_scripts
---

The client sent `request` with a message of `ping`. A server listener filtered to that channel read it with `event.data.getString('message')`. The server used `event.player.sendData('reply', {message: 'pong'})` and the client received `pong`.
