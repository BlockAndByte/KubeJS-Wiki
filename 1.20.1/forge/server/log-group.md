---
title: "Group messages from a named logger"
topic_id: core.server.log-group
kind: guide
folders:
  - server_scripts
examples:
  - core.server.log-group.example1
---

Save this in `kubejs/server_scripts/log-group.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`log.group()` Start an indented group.

## Example

```javascript
// Write sample messages during server startup.
ServerEvents.loaded(event => {
	// Create a separate named logger.
	const log=Java.createConsole('CheckLogging')
	// Disable its KubeJS file output.
	log.setWriteToFile(false)
	// Start an indented group.
	log.group()
	// Log the first and second messages on separate lines.
	log.log('One','Two')
	// Write a plain warning.
	log.warn('Warning sample')
	// Pass a warning format and the text for its placeholder.
	log.warnf('Warning %s','formatted')
	// End the group.
	log.groupEnd()
})
```

## What it does

The logger indented One and Two on separate lines. The formatted warning read Warning formatted.
