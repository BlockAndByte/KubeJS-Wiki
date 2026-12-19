---
title: "Register a custom sound object"
topic_id: core.startup.custom-object
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.custom-object.example1
---

Save this in `kubejs/startup_scripts/custom-object.js`. Restart the server.

```javascript
// Choose the sound event registry and provide a callback.
StartupEvents.registry('sound_event', event => {
	// Load the Minecraft sound event class.
	const Sound=Java.loadClass('net.minecraft.sounds.SoundEvent')
	// Supply a registry name and a factory that takes the sound ID and range of 24.
	event.createCustom('manual',()=>Sound.createFixedRangeEvent(Utils.id('kubejs:manual'),24))
})
```

## What it does

The supplier created a sound event with the ID `kubejs:manual` and a fixed range of 24. A null supplier was rejected. Registering the sound event alone does not supply an audio file.
