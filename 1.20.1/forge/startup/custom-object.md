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

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'sound_event'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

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

The supplier created a sound event with the ID `kubejs:manual` and a fixed range of 24. A null supplier was rejected. Registering the sound event alone does not supply an audio file. Using `createObject()` inside a custom supplier returned the same instance later found under the registered ID for eight item builders, nine block builders and a mob effect builder. A custom sound supplier retained its resource ID and a fixed range of 20. For unregistered item and block builders, `get()` returned no object. `createObject()` called each supplier once but did not register the preview ID or change what `get()` returned.
