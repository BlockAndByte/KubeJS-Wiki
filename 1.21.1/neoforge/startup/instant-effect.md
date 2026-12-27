---
title: "Mark a custom effect as instant"
topic_id: core.startup.instant-effect
kind: reference
folders:
  - startup_scripts
---

In the `mob_effect` startup registry, supply an `.effectTick(...)` callback as well as `.instant()`. The callback receives the affected living entity and the amplifier.

| Builder settings | Reported as instant |
| --- | --- |
| `.instant()` alone | No |
| `.instant()` with a callback | Yes |
| `.instant(true)` with a callback | Yes |
| `.instant(false)` with a callback | No |

The instant flag does not guarantee a single callback when adding an effect directly to a player. With `player.potionEffects.add`, an instant effect lasting three ticks triggered three server callbacks with amplifier 2. A regular effect lasting five ticks triggered five with amplifier 1.

## Related tasks

- [Count effect ticks](recurring-effect.md)
