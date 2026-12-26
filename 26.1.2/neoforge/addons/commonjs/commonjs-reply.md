---
title: Reply to a client request
topic_id: addon.commonjs.commonjs-reply
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-reply.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Pair this server script with [Request an item ID from the server](commonjs-request.md). Save both scripts before joining the world.

## Syntax

`fruitChannel.onServer(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(player, data) => { … }` | Runs on the server side of the channel or script. |

`fruitChannel.sendTo(player, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player affected by the operation. |
| `data` | `{ answer: 'minecraft:apple' }` | Message contents delivered to the receiver. |

`fruitChannel.onServer(callback)` supplies the sender and payload. Use `fruitChannel.sendTo(player, data)` to reply to just that player.

## Example

```javascript
// Limit this request channel to two messages per player per second.
// ID, settings.
const fruitChannel = CommonNet.channel('orchard_lookup', { rateLimitPerSecond: 2 })

// Send the answer only to the player who asked.
fruitChannel.onServer((player, data) => {
	if (data && data.question === 'fruit') {
		// Recipient, payload.
		fruitChannel.sendTo(player, { answer: 'minecraft:apple' })
	}
})
```

## What it does

Replies only to the player asking about fruit. The reply contains the item ID `minecraft:apple`. The channel accepted two requests in a burst, dropped a third and accepted a later request. In a separate two-player check, each client received its own direct reply. Both received a broadcast and an Overworld message. Neither received the message sent to the Nether. A tracking message reached both players when they were together, then reached only the host after the other player moved 512 blocks away.
