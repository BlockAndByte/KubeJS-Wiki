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

`kubejs/server_scripts/console-object.js`

## Syntax

`log.printObject(value)` inspects an object on the custom console.

## Example

```javascript
// Inspect a Java object.
ServerEvents.loaded(event => {
	// Create a separate debug console.
	const log = Java.createConsole('DebugProbe')
	log.setWriteToFile(false)
	log.trace()
	log.printClass('net.minecraft.world.InteractionHand')
	// Inspect a Java object.
	log.printClass('net.minecraft.world.InteractionResult', true)
	log.printObject(null)
	// Inspect a Java object.
	log.printObject(Utils.id('minecraft:diamond'), false)
	console.info('debug ' + log.getLogger().getName())
})
```

## What it does

On a console from `Java.createConsole('DebugProbe')`, calling `log.printObject(Utils.id('minecraft:diamond'), false)` identified a ResourceLocation. Passing null to `log.printObject(null)` printed a null heading.
