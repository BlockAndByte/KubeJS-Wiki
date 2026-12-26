---
title: "Set Curios Fortune and Looting bonuses"
topic_id: addon.kubejs-curios.set-curios-fortune-and-looting-bonuses
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.set-curios-fortune-and-looting-bonuses.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_set-curios-fortune-and-looting-bonuses.js`. Restart Minecraft.

## Syntax

`CurioCapability.create().modifyFortuneLevel(callback).modifyLootingLevel(callback).isEnderMask(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `modifyFortuneLevel.callback` | `slot => { … }` | Adjusts the effective Fortune level. |
| `modifyLootingLevel.callback` | `slot => { … }` | Adjusts the effective Looting level. |
| `predicate` | `slot => { … }` | Decides whether the equipped item protects the player from an Enderman’s gaze. |

`modifyFortuneLevel(callback)` and `modifyLootingLevel(callback)` return integer levels. `isEnderMask(predicate)` returns a boolean. Slot eligibility is configured separately.

## Example

```javascript
// Configure emeralds as Curios items.
ItemEvents.modification(event => {
	// Supply the item ID and configuration callback.
	event.modify('minecraft:emerald', item => {
		// Return different bonuses depending on the equipped slot.
		const rules = CurioCapability.create()
			.modifyFortuneLevel(slot => slot.identifier() == 'ring' ? 2 : 0)
			.modifyLootingLevel(slot => slot.identifier() == 'ring' ? 1 : 0)
			.isEnderMask(slot => slot.identifier() == 'head')
		item.setCurioCapability(rules)
	})
})
```

## What it does

The ring context returned Fortune 2 and Looting 1. A head slot returned Fortune 0 and enabled the Enderman mask flag. These checks queried the capability directly without rolling loot or testing mob behavior.
