---
title: Identify a gateway wave entity
topic_id: addon.gatewaysjs.gateways-hook-waveentityspawned
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-hook-waveentityspawned.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Print the entity type as the gateway creates it.

## Syntax

`GatewaysEvents.waveEntitySpawned(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `GatewaysEvents.waveEntitySpawned` fires. |

`GatewaysEvents.waveEntitySpawned(callback)` Read `event.waveEntityId` from each spawn event.

## Example

```javascript
// Print the entity type as the gateway creates it.
GatewaysEvents.waveEntitySpawned(event => {
	console.info('Wave entity ' + event.waveEntityId)
})
```

## What it does

In a single-pig wave, the entity event arrived before the wave start event. In a two-player test, both clients detected the gateway and its pig in the world. This confirms that the wave entity reached both clients. The server handled the opening and spawn events.
