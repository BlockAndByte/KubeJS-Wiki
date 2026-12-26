---
title: "Build a coffee effect"
topic_id: addon.kubejs-actually-additions.build-a-coffee-effect
kind: guide
addon_id: kubejs-actually-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-actually-additions.build-a-coffee-effect.example1
---

Requires [KubeJS Actually Additions 1.21.1-0.4.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-actually-additions_build-a-coffee-effect.js`. Restart Minecraft.

## Syntax

`EffectInstance.ofId(id, duration, amplifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:speed'` | Effect whose duration and strength are being configured. |
| `duration` | `80` | Duration of the status effect in ticks. |
| `amplifier` | `1` | Effect strength, starting at zero for level I. |

`EffectInstance.ofId(id, duration, amplifier)` accepts an effect ID. `ofEffect` accepts a holder instead. You can omit the amplifier or both numeric arguments.

## Example

```javascript
// Inspect the result after the server loads.
ServerEvents.loaded(event => {
	// Choose Speed, a duration of 80 and an amplifier of 1.
	const speed = EffectInstance.ofId('minecraft:speed', 80, 1)
	console.info('Speed amplifier: ' + speed.amplifier())
})
```

## What it does

Both forms stored duration 10 and amplifier 0 by default. Passing only a duration changed it to 80. Supplying both numbers stored 80 and 1.
