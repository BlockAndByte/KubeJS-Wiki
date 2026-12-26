---
title: Log a random block tick
topic_id: core.server.random-block-tick
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.server.random-block-tick.example
section: Server scripts
related:
  - core.server.handle-main-hand-block-click
  - core.server.log-breaking
  - core.server.log-placement
  - core.server.detector-change
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

First save the [startup script](#startup-script) below. Save the listener in the server scripts folder and restart Minecraft.

## Syntax

`BlockEvents.randomTick(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'kubejs:audit_random_tick'` | Block that the event must involve. |
| `callback` | `event => { … }` | Runs when `BlockEvents.randomTick` fires. |

`event.create(id).randomTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'audit_random_tick'` | Registry name for the new entry. |
| `callback` | `() => { … }` | Runs when `BlockEvents.randomTick` fires. |

The example reads `event.block` from the callback parameter.

## Examples

### Server listener

```javascript
// Handle BlockEvents.randomTick with the callback below.
// Filter, event handler.
BlockEvents.randomTick('kubejs:audit_random_tick', event => {
	console.info('randomTick ' + event.block.id + ' received a random tick')
})
```

## What it does

Prints the block ID each time the registered block receives a random tick. Random ticks have no fixed interval.

## Startup script

Save this once in [`kubejs/startup_scripts/`](../../../startup/index.md) and restart Minecraft. Place the new block to receive random ticks.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register audit_random_tick with the settings below.
	event.create('audit_random_tick').randomTick(() => {})
})
```
