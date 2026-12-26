---
title: "Set a notification duration"
topic_id: core.server.notification-duration
kind: guide
folders:
  - server_scripts
examples:
  - core.server.notification-duration.example1
---

Save this in `kubejs/server_scripts/notification-duration.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

Runs when the server finishes loading.

## Example

```javascript
// Build a notification on server startup.
ServerEvents.loaded(event => {
	// Set the notification text to Oak and its duration to two seconds.
	const note=Notification.make(n=>{n.text=Component.of('Oak');n.duration=Duration.ofSeconds(2)})
})
```

## What it does

A notification built with `Notification.make()` retained the text Oak and a two-second duration. This example only builds the notification. A new `NotificationBuilder()` used 5,000 milliseconds with text shadow enabled.
