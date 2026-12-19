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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-trace.js`

```javascript
// Print the current stack trace.
ServerEvents.loaded(event => {
	const log = Java.createConsole('DebugProbe')
	log.setWriteToFile(false)
	log.trace()
	log.printClass('net.minecraft.world.InteractionHand')
	// Print the current stack trace.
	log.printClass('net.minecraft.world.InteractionResult', true)
	log.printObject(null)
	// Print the current stack trace.
	log.printObject(Utils.id('minecraft:diamond'), false)
	console.info('CORE1201 debug ' + log.getLogger().getName() + ' END')
})
```

## What it does

Call `log.trace()` on a console created with `Java.createConsole('DebugProbe')`. Look for the Stack Trace heading in the server log.
