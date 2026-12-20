---
title: "Choose a note block instrument"
topic_id: core.startup.instrument
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.instrument.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/instrument.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('amber')
		.mapColor('gold')
		.instrument('bell')
		.bounciness(0.75)
		.noValidSpawns(true)
		.redstoneConductor(false)
		.viewBlocking(false)
		.suffocating(false)
	event
		.create('blue')
		.dynamicMapColor(state => 'diamond')
		.defaultCutout()
})
```

## What it does

The state of a block registered with `instrument('bell')` reported the bell instrument. This checks the setting without listening to playback.
