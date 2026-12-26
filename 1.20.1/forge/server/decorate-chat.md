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

`kubejs/server_scripts/decorate-chat.js`

## Syntax

`PlayerEvents.decorateChat(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.decorateChat` fires. |

The example reads `event.message` from the callback parameter.

## Example

```javascript
// Read chat before delivery.
PlayerEvents.decorateChat(event =>
	console.info('decorate ' + event.message)
)
```

## What it does

The decorator received `Hello Forge` in `event.message` before the chat listener ran. This check left the message unchanged. Writing the message changed the component text. Writing the component then changed the underlying message again. The reported username matched the player profile.
