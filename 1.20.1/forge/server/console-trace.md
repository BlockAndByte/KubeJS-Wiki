---
title: "Print the current stack trace"
topic_id: core.server.console-trace
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-trace.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/console-trace.js`

## Syntax

`log.trace()` produces a stack trace on the selected console.

## Example

```javascript
// Print the current stack trace.
ServerEvents.loaded(event => {
	// Create a separate debug console.
	const log = Java.createConsole('DebugProbe')
	log.setWriteToFile(false)
	log.trace()
	log.printClass('net.minecraft.world.InteractionHand')
	// Print the current stack trace.
	log.printClass('net.minecraft.world.InteractionResult', true)
	log.printObject(null)
	// Print the current stack trace.
	log.printObject(Utils.id('minecraft:diamond'), false)
	console.info('debug ' + log.getLogger().getName())
})
```

## What it does

Call `log.trace()` on a console created with `Java.createConsole('DebugProbe')`. Look for the Stack Trace heading in the server log.
