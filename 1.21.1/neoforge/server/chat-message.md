---
title: "Choose who receives a chat message"
topic_id: core.server.chat-message
kind: reference
folders:
  - server_scripts
---

Pass a message to `tell`. The client chat log recorded a different test message for each call.

| Call | Receiver used in the check |
| --- | --- |
| `event.player.tell(message)` | The player who sent the event |
| `server.tell(message)` | The integrated server |
| `server.overworld().tell(message)` | The Overworld |
| `server.overworld().getPlayers().tell(message)` | The Overworld player list |
| `Client.tell(message)` | The local client in a client script |

The test used one connected player. It did not check delivery across dimensions or to additional players.
