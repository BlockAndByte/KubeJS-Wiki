---
title: "Inspect a Java object"
topic_id: core.server.console-object
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-object.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-object.js`

```javascript
// Inspect a Java object.
ServerEvents.loaded(event => {
	const log = Java.createConsole('DebugProbe')
	log.setWriteToFile(false)
	log.trace()
	log.printClass('net.minecraft.world.InteractionHand')
	// Inspect a Java object.
	log.printClass('net.minecraft.world.InteractionResult', true)
	log.printObject(null)
	// Inspect a Java object.
	log.printObject(Utils.id('minecraft:diamond'), false)
	console.info('CORE1201 debug ' + log.getLogger().getName() + ' END')
})
```

## What it does

On a console from `Java.createConsole('DebugProbe')`, calling `log.printObject(Utils.id('minecraft:diamond'), false)` identified a ResourceLocation. Passing null to `log.printObject(null)` printed a null heading.
