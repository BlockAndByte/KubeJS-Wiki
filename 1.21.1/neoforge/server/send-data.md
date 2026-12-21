---
title: "Send data between server and client"
topic_id: core.server.send-data
kind: reference
folders:
  - server_scripts
---

Use `sendData(channel)` for a signal or `sendData(channel, data)` for a message with a compound payload. Register `NetworkEvents.dataReceived(channel, callback)` on the receiving side with the same channel name.

| Direction | Sender |
| --- | --- |
| Server to a player | `event.player` |
| Server to connected players | `server` |
| Server to a player list | `server.overworld().getPlayers()` |
| Client to server | `Client.player` |

The receiving callback read the string field with `event.data.getString('audit')`. A signal without a payload delivered no fields. Both directions were checked in a single-player world.

## Sending a private reply

Use `event.player.sendData` inside the server’s receiving callback to reply to the player who sent the message. With two players connected to a dedicated server, each received only their own name and counter. The receiving client read the name with `event.data.getString('who')` and the counter with `event.data.getDouble('round')`.

For permission checks, use the command source for the player. Both non-operator players failed the level 2 check while the server’s own source passed it.
