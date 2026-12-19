---
title: "Cancel a command"
topic_id: core.server.event-cancel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.event-cancel.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/event-cancel.js`

```javascript
// Cancel a command.
let called = 0
let after = 0
// Pass the event filter and callback.
ServerEvents.command('time', event => {
	called++
	if (called === 1) event.cancel()
	if (called === 2) event.cancel('Blocked')
	if (called === 3) event.exit()
	if (called === 4) event.exit('Exit')
	if (called === 5) event.success()
	if (called === 6) event.success('Success')
	after++
})
```

## What it does

Both `event.cancel()` and `event.cancel('Blocked')` ended the handler immediately. Neither time command changed the clock.
