---
title: "Set fluid behavior"
topic_id: core.startup.fluid-behavior
kind: reference
folders:
  - startup_scripts
---

In `StartupEvents.registry('fluid', event => { … })`, use the fluid builder’s `type` callback to change the fluid type. With `t` as the callback parameter, `t.canSwim(false)` disables the swimming flag.

| Setting | What the registered type reported |
| --- | --- |
| `canSwim`, `canDrown`, `canPushEntity` | Each returned the selected boolean for the player. |
| `canHydrate`, `canExtinguish` | The entity checks followed the selected flags. |
| `canConvertToSource` | The fluid state and level check followed the flag. |
| `supportsBoating` | The type returned the selected flag with no boat supplied. |
| `motionScale(0.125)` | The player motion scale was 0.125. |
| `fallDistanceModifier(0.25)` | The player fall distance multiplier was 0.25. |
| `pathType('water')`, `adjacentPathType('danger_fire')` | The path queries returned water and adjacent fire danger respectively. |

These checks read the registered settings. They did not measure travel speed or damage in a pool.
