---
title: "Spawn particles near a player"
topic_id: core.server.spawn-particles
kind: reference
folders:
  - server_scripts
---

Use `player.level.spawnParticles` to send a particle effect from the server. For a local effect, use `Client.level.spawnParticles` in a client script.

## Syntax

`level.spawnParticles(options, overrideLimiter, x, y, z, vx, vy, vz, count, speed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `options` | End rod particle | Particle to display. |
| `overrideLimiter` | `true` | Requests an override of the particle limiter. |
| `x` | `player.x` | Horizontal origin. |
| `y` | `player.y + 1` | One block above the player’s feet. |
| `z` | `player.z` | Origin on the Z axis. |
| `vx` | `0` | No spread on the X axis for a group. |
| `vy` | `0` | No spread on the Y axis for a group. |
| `vz` | `0` | No spread on the Z axis for a group. |
| `count` | `31` on the server, `17` locally | Requested particle count. The client count increased by the requested number in both checks. |
| `speed` | `0` | Speed of the particles. |

**A count of zero sends one particle.** To skip the effect, skip the call. Both the server and local checks increased the client’s particle count by one.
