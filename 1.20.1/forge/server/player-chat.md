---
title: "Read a chat message"
topic_id: core.server.player-chat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-chat.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-chat.js`

```javascript
// Read a chat message.
PlayerEvents.chat(event => console.info('CORE1201 chat ' + event.message + ' END'))
```

## What it does

The client sent `Hello Forge` in the integrated world. The chat event exposed that text in `event.message` after decoration.
