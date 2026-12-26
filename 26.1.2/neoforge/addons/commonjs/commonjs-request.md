---
title: Request an item ID from the server
topic_id: addon.commonjs.commonjs-request
kind: guide
addon_id: commonjs
folders:
  - client_scripts
examples:
  - addon.commonjs.commonjs-request.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Install [Reply to a client request](commonjs-reply.md) on the server first. Save this client script and join the world.

## Syntax

`fruitChannel.sendToServer(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ question: 'fruit' }` | Message contents delivered to the receiver. |

`fruitChannel.sendToServer(data)` sends the question once a player is present. Read `data.answer` in `fruitChannel.onClient`. Use the same channel ID on both sides.

## Example

```javascript
// Use the same channel and rate limit as the server.
// ID, settings.
const fruitChannel = CommonNet.channel('orchard_lookup', { rateLimitPerSecond: 2 })

// Write the reply to the client log.
fruitChannel.onClient(data => {
	console.info('Orchard reply ' + data.answer)
})

let askedForFruit = false

// Send one request after the player enters the world.
ClientEvents.tick(event => {
	if (askedForFruit || !Client.player) return
	askedForFruit = true
	fruitChannel.sendToServer({ question: 'fruit' })
})
```

## What it does

Sends one request when a player becomes available and prints `Orchard reply minecraft:apple` in the client log. The flag limits requests to one per script load.
