---
title: Read the default notification duration
topic_id: core.server.text-notice-duration
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-notice-duration.example
section: Server scripts
related:
  - core.server.text-notice-icon
  - core.server.text-notice-colors
  - core.server.player-toast-data
  - core.server.player-toast
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`note.duration()`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build a notification to inspect without sending it.
	const note = Notification.ofText(Text.of('Ready'))
	console.info('text-notice-duration ' + note.duration().toMillis())
})
```

## What it does

The default duration is 5,000 milliseconds. This example inspects the data without displaying a notification.
