---
title: "Send particles from the server"
topic_id: core.server.send-particles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.send-particles.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('particle')` once from a client tick handler.

`kubejs/server_scripts/send-particles.js`

## Syntax

`p.level.spawnParticles(id, force, x, y, z, dx, dy, dz, count, speed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:flame'` | Identifies the entry. |
| `force` | `true` | Controls whether the request bypasses the usual particle limit. |
| `x` | `p.x` | X coordinate. |
| `y` | `p.y + 1` | Y coordinate. |
| `z` | `p.z` | Z coordinate. |
| `dx` | `0` | Particle spread along this axis for a group. |
| `dy` | `0` | Particle spread along this axis for a group. |
| `dz` | `0` | Particle spread along this axis for a group. |
| `count` | `17` | Number requested. Zero has a separate single-particle behavior. |
| `speed` | `0` | Speed parameter for the particle request. |

`p.level.spawnParticles(id, force, x, y, z, dx, dy, dz, count, speed)` sends particles from the position one block above the sender with zero spread.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('particle', event => {
	// Center the effect above the sender.
	const p = event.player

	// Send particles from the server.
	p.level.spawnParticles('minecraft:flame', true, p.x, p.y + 1, p.z, 0, 0, 0, 17, 0)
	p.sendData('sent')
})
```

## What it does

The server sent 17 flames near a player. The client particle count rose from zero to 17 and returned to zero. In `level.spawnParticles`, pass the particle ID, the override flag, three position coordinates, three spread values, the count and speed. The check used zero spread and speed. On the client, calls with counts of 19 and 0 together produced 20 flame particles. The particle count returned to zero after the effect ended.
