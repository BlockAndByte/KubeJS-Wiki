---
title: "Give a living entity a status effect"
topic_id: core.server.add-effect
kind: reference
folders:
  - server_scripts
---

Use `entity.potionEffects.add(...)` on a living entity. For example, `entity.potionEffects.add('minecraft:speed', 80, 2)` gives Speed III for 80 ticks.

## Syntax

`entity.potionEffects.add(id)`

`entity.potionEffects.add(id, duration)`

`entity.potionEffects.add(id, duration, amplifier)`

`entity.potionEffects.add(id, duration, amplifier, ambient, showParticles)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:speed'` | Effect to apply. |
| `duration` | `80` | Optional duration in ticks. Defaults to 200. |
| `amplifier` | `2` | Optional strength starting at zero for level I. Defaults to zero. |
| `ambient` | Omitted | Ambient effect flag. Supply this together with particle visibility in the five-argument form. |
| `showParticles` | Omitted | Controls particle visibility. Particles are visible by default. |

`entity.potionEffects.getDuration(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:speed'` | Effect to look up. Returns zero if the effect is absent. |
