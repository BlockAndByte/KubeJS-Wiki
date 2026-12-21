---
title: "Inspect a Java class"
topic_id: core.server.console-class
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-class.example1
---

Save this in `kubejs/server_scripts/console-class.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`log.printClass('net.minecraft.world.InteractionHand')` Inspect the interaction hand class alone.

## Example

```javascript
// Inspect classes when the server loads.
ServerEvents.loaded(event=>{
	// Create a console named DebugProbe.
	const log=Java.createConsole('DebugProbe')
	// Keep output in the server log without a separate console file.
	log.setWriteToFile(false)
	// Inspect the interaction hand class alone.
	log.printClass('net.minecraft.world.InteractionHand')
	// Name the result class and pass true to include its parent classes.
	log.printClass('net.minecraft.world.InteractionResult',true)
})
```

## What it does

The first call prints one class. The second includes its superclasses, starting with Enum and ending with Object.
