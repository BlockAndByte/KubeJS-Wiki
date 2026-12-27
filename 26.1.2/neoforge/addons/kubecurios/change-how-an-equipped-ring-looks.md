---
title: Change how an equipped ring looks
topic_id: addon.kubecurios.change-how-an-equipped-ring-looks
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.change-how-an-equipped-ring-looks.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use the [ring slot setup](assign-and-validate-the-ring-slot.md) and put this script in `kubejs/startup_scripts/`.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).texture(texture).armorAppearance(part, asset).itemAppearance(anchor, x, y, z, scale)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'emerald_appearance_ring'` | Registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `texture` | `'minecraft:item/emerald'` | Resource location of the texture. |
| `part` | `'head'` | Armor part whose appearance is configured. |
| `asset` | `'minecraft:iron'` | Asset used to draw the armor. |
| `anchor` | `'right_arm'` | Attachment point for the displayed item. |
| `x` | `0` | X coordinate. |
| `y` | `0.6` | Y coordinate. |
| `z` | `0.3` | Z coordinate. |
| `scale` | `0.8` | Size multiplier for the displayed item. |

`.armorAppearance(part, asset)` sets the armor layer. `.itemAppearance(anchor, x, y, z, scale)` positions and scales the item relative to the selected body part.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register emerald_appearance_ring with the settings below.
	event
		// ID, builder type.
		.create('emerald_appearance_ring', 'kubecurios:curio')
		.slot('ring')
		.texture('minecraft:item/emerald')
		// Part, equipment asset.
		.armorAppearance('head', 'minecraft:iron')
		// Anchor, x, y, z, scale.
		.itemAppearance('right_arm', 0, 0.6, 0.3, 0.8)
})
```

## What it does

While the ring is equipped, the player model shows an iron helmet and an emerald at the right arm. The slot’s visibility toggle hides both appearances while keeping the ring equipped.

## HUD and tooltips in KubeCurios 1.4.1

Use `.hudDisplay()` with an active skill to show its icon. Three copies of the amber ring and one blue ring produced two HUD icons. Unequipping everything cleared both icons.

- `.slotGlow(0x00ff00, 'ready')` gave the ready ring a green glow. An unknown mode was rejected.
- `.slotBadge(ctx => ctx.getInt('hits', 0) > 0 ? 'H' : ctx.onCooldown() ? 'C' : 'A', 0xffffff)` changed the badge to H after a hit updated the equipped stack.
- `.slotBar(ctx => 0.5, 0xff0000)` drew a half-length red bar.

In `dynamicTooltip`, `ctx.slot()` and `ctx.slotIndex()` identified ring position 0. The tooltip received the updated hit count, decimal value and boolean flag. `ctx.onCooldown()` and `ctx.onFatalDamageCooldown()` changed independently. `ctx.wearTicks()` increased while equipped. The held-tooltip callback also read the slot and index when invoked directly.
