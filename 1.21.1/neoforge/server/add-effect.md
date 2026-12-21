---
title: "Give a living entity a status effect"
topic_id: core.server.add-effect
kind: reference
folders:
  - server_scripts
---

Use `entity.potionEffects.add(...)` on a living entity. For example, `entity.potionEffects.add('minecraft:speed', 80, 2)` gives Speed III for 80 ticks.

## Syntax

| Arguments in order | What they control |
| --- | --- |
| `id` | Effect ID. The duration defaults to 200 ticks. |
| `id, duration` | Duration in ticks. The amplifier defaults to 0. |
| `id, duration, amplifier` | Strength starting at 0 for level I. Particles are visible by default. |
| `id, duration, amplifier, ambient, showParticles` | The last two booleans set the ambient flag and particle visibility independently. |

`entity.potionEffects.getDuration(id)` returns 0 when the effect is absent.
