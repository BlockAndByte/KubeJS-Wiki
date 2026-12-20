---
title: "Read chat before delivery"
topic_id: core.server.decorate-chat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.decorate-chat.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/decorate-chat.js`

```javascript
// Read chat before delivery.
PlayerEvents.decorateChat(event =>
	console.info('CORE1201 decorate ' + event.message + ' END')
)
```

## What it does

The decorator received `Hello Forge` in `event.message` before the chat listener ran. This check left the message unchanged. Writing the message changed the component text. Writing the component then changed the underlying message again. The reported username matched the player profile.
