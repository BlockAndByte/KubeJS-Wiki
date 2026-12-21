---
title: "Write to a named console"
topic_id: core.server.custom-console
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-console.example1
---

Save this in `kubejs/server_scripts/custom-console.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`log.infof('Fixture %s %s', 'wrappers', 'ok')` Pass the format string and the two words to insert into its placeholders.

## Example

```javascript
// Write a message during server startup.
ServerEvents.loaded(event => {
	// Choose the logger name.
	const log=Java.createConsole('AuditCore')
	// Pass the format string and the two words to insert into its placeholders.
	log.infof('Fixture %s %s','wrappers','ok')
})
```

## What it does

The server log showed Fixture wrappers ok under the AuditCore logger. The two placeholders take the following arguments in order. Two consoles using the same logger kept separate mute and debug settings. Use `getWriteToFile()` to read the flag. The name `writeToFile` resolves to a function. With file logging enabled, `flush(true)` wrote queued messages. After `resetFile()` and a 20-tick wait, the KubeJS server log retained the later marker and omitted the earlier one. The main server log still contained both. Resetting the file can erase earlier messages from the same script type.
