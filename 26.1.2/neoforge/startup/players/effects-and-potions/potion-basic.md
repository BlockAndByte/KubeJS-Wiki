---
title: "Set potion effects"
topic_id: core.startup.potion-basic
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-basic.example
section: Startup scripts
related:
  - core.startup.mob-effect-modifier
  - core.startup.mob-effect-category
  - core.startup.potion-multiple
---

Choose the form that fits your script. Run the examples separately.

## Add Speed to a potion

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).effect(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:potion_basic'` | Registry name for the new entry. |
| `effect.id` | `'minecraft:speed'` | Identifier of the status effect. |

`.effect(id)` supplies only the effect ID. The stored duration and amplifier both default to zero here.

### Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_basic with the settings below.
	event.create('kubejs:potion_basic').effect('minecraft:speed')
})
```

### What it does

The Speed entry has duration 0 and amplifier 0. Specify a duration for a timed effect.

## Set a potion duration

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).effect(effect, duration)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:potion_time'` | Registry name for the new entry. |
| `effect` | `'minecraft:speed'` | Effect to apply. |
| `duration` | `300` | Duration of the status effect in ticks. |

### Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_time with the settings below.
	// Effect, duration in ticks.
	event.create('kubejs:potion_time').effect('minecraft:speed', 300)
})
```

### What it does

The Speed entry lasts 300 ticks and uses amplifier 0.

## Set a potion amplifier

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).effect(effect, duration, amplifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:potion_level'` | Registry name for the new entry. |
| `effect` | `'minecraft:speed'` | Effect to apply. |
| `duration` | `300` | Duration of the status effect in ticks. |
| `amplifier` | `1` | Effect strength, starting at zero for level I. |

### Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_level with the settings below.
	// Effect, duration in ticks, amplifier.
	event.create('kubejs:potion_level').effect('minecraft:speed', 300, 1)
})
```

### What it does

The Speed entry lasts 300 ticks and uses amplifier 1 (Speed II).

## Set potion visibility

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).effect(id, ticks, amplifier, ambient, particles)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:potion_particles'` | Registry name for the new entry. |
| `effect.id` | `'minecraft:speed'` | Identifier of the status effect. |
| `ticks` | `300` | Duration of the effect in game ticks. |
| `amplifier` | `1` | Effect strength, starting at zero for level I. |
| `ambient` | `true` | Controls the ambient effect flag. |
| `particles` | `false` | Controls whether effect particles are visible. |

`.effect(id, ticks, amplifier, ambient, particles)` sets ambient mode and disables particles here. This overload also left the icon disabled.

### Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_particles with the settings below.
	// Effect, duration in ticks, amplifier, ambient, particles.
	event.create('kubejs:potion_particles').effect('minecraft:speed', 300, 1, true, false)
})
```

### What it does

The Speed entry has the ambient flag set. Both particles and the icon are disabled.

## Set the potion icon flag

**Folder** [`kubejs/startup_scripts/`](../../index.md)

### Syntax

`event.create(id).effect(id, ticks, amplifier, ambient, particles, icon)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:potion_icon'` | Registry name for the new entry. |
| `effect.id` | `'minecraft:speed'` | Identifier of the status effect. |
| `ticks` | `300` | Duration of the effect in game ticks. |
| `amplifier` | `1` | Effect strength, starting at zero for level I. |
| `ambient` | `true` | Controls the ambient effect flag. |
| `particles` | `false` | Controls whether effect particles are visible. |
| `icon` | `true` | Icon to display. |

`.effect(id, ticks, amplifier, ambient, particles, icon)` allows separate flags for particle and icon visibility.

### Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_icon with the settings below.
	// Effect, duration in ticks, amplifier, ambient, particles, icon.
	event.create('kubejs:potion_icon').effect('minecraft:speed', 300, 1, true, false, true)
})
```

### What it does

The ambient Speed entry has particles disabled and the icon enabled.
