---
title: "Run an effect callback on each tick"
topic_id: core.startup.recurring-effect
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.recurring-effect.example1
---

Log the amplifier while a status effect is active on the server.

Save this in `kubejs/startup_scripts/recurring-effect.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mob_effect'` | Selects status effects. |
| `callback` | `event => { … }` | Registers the custom effect. |

`event.create(id).effectTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'orchard_pulse'` | Names the new effect. |
| `callback` | `(entity, amplifier) => { … }` | Receives the affected entity and the effect amplifier. |

The side check keeps client ticks out of the log.

## Example

```javascript
// Choose the registry and supply the creation callback.
StartupEvents.registry('mob_effect', event => {
  event.create('orchard_pulse').effectTick((entity, amplifier) => {
    if (!entity.level.isClientSide()) console.info('Orchard pulse ' + amplifier)
  })
})
```

### Example with optional settings

Replace `event.create('orchard_pulse')` with the following expression. Keep the rest of the chain in place.

`event.create('orchard_pulse').beneficial().color(0x12ab34)`

- `.beneficial()` Classifies the effect as beneficial.
- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

Applying the effect for five ticks with amplifier 1 produced five server log entries reading `Orchard pulse 1`. Avoid logging every tick in a live pack.

## Related tasks

- [Apply a status effect](../server/add-effect.md)
