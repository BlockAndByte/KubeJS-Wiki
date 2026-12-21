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

| Arguments | Values used in the checks |
| --- | --- |
| `options` | The vanilla end rod particle, `Java.loadClass('net.minecraft.core.particles.ParticleTypes').END_ROD`. |
| `overrideLimiter` | `true` requests an override of the particle limiter. |
| `x, y, z` | `player.x, player.y + 1, player.z` puts the origin one block above the player’s feet. |
| `vx, vy, vz` | Three zeros keep the starting position fixed for a group. |
| `count` | The client particle count increased by 31 for a server request of 31 and by 17 for a local request of 17. |
| `speed` | Zero in each check. |

**A count of zero sends one particle.** To skip the effect, skip the call. Both the server and local checks increased the client’s particle count by one.
