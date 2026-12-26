---
title: "Read time constants in milliseconds"
topic_id: core.server.time-constants
kind: guide
folders:
  - server_scripts
examples:
  - core.server.time-constants.example1
---

Save this in `kubejs/server_scripts/time-constants.js` and start the server or reopen the world.

## Syntax

`SECOND`, `MINUTE` and `HOUR` are measured in milliseconds.

## Example

```javascript
// Read time constants in milliseconds.
ServerEvents.loaded(event => {
	console.info('Time units: ' + [SECOND, MINUTE, HOUR].join(', '))
})
```

## What it does

The server log shows the following values.

- `Time units: 1000, 60000, 3600000`
