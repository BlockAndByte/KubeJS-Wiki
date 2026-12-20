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

`kubejs/server_scripts/player-chat.js`

```javascript
// Read a chat message.
PlayerEvents.chat(event => console.info('chat ' + event.message))
```

## What it does

The client sent `Hello Forge` in the integrated world. The chat event exposed that text in `event.message` after decoration.
