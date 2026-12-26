---
title: "Choose a Curios equip sound"
topic_id: addon.kubejs-curios.choose-a-curios-equip-sound
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.choose-a-curios-equip-sound.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_choose-a-curios-equip-sound.js`. Restart Minecraft.

## Syntax

`modifyEquipSound(callback)` expects a Curios `SoundInfo` object. Its constructor takes the sound event, volume and pitch.

## Example

```javascript
// Load the sound record required by the callback.
const GemSound = Java.loadClass('top.theillusivec4.curios.api.type.capability.ICurio$SoundInfo')

// Give the diamond an equipment sound.
ItemEvents.modification(event => {
	// Select the item and supply its behavior.
	event.modify('minecraft:diamond', item => {
		// Set the sound event, volume and pitch.
		const chime = new GemSound('minecraft:block.amethyst_block.chime', 0.5, 1.25)
		item.setCurioCapability(CurioCapability.create().modifyEquipSound(() => chime))
	})
})
```

## What it does

The capability returned the amethyst chime with volume 0.5 and pitch 1.25. The test inspected the sound data with playback muted.
