---
title: Check atlas sprite registration
check_scope: Direct callback
topic_id: core.client.atlas-sprite
kind: guide
folders:
  - client_scripts
examples:
  - core.client.atlas-sprite.example
section: Client scripts
related:
  - core.startup.block-renderer-event
  - core.startup.entity-renderer-event
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.atlasSpriteRegistry(atlasId, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `atlasId` | `'minecraft:blocks'` | Atlas into which the new sprite is registered. |
| `callback` | `event => { … }` | Runs when `ClientEvents.atlasSpriteRegistry` fires. |

`event.register(spriteId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `spriteId` | `'minecraft:item/diamond_hoe'` | Resource identifier for the sprite. |

`ClientEvents.atlasSpriteRegistry(atlasId, callback)` targets the blocks atlas. Inside a directly dispatched callback, `event.register(spriteId)` passes an ID to the consumer. See [Issues](#issues) for the startup limitation.

## Example

```javascript
// Handle ClientEvents.atlasSpriteRegistry with the callback below.
// ID, sprite handler.
ClientEvents.atlasSpriteRegistry('minecraft:blocks', event => {
	// Send the diamond hoe sprite ID to the callback’s consumer.
	event.register('minecraft:item/diamond_hoe')
})
```

## What it does

When dispatched directly, the callback passes `minecraft:item/diamond_hoe` to the sprite consumer. Receiving the ID alone does not confirm atlas registration.

## Issues

> In KubeJS 26.1.2-8.0.8 the listener loaded, but ordinary client startup and world entry did not fire it for `minecraft:blocks`. This example demonstrates the callback only. It does not establish that Minecraft added the sprite to an atlas.
