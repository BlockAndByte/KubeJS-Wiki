---
title: "Build activity data locally"
topic_id: addon.presencejs.activity
kind: guide
addon_id: presencejs
section: Addons
folders:
  - client_scripts
examples:
  - addon.presencejs.activity.example1
---

Requires [PresenceJS 0.1.0](https://www.curseforge.com/minecraft/mc-mods/presencejs/files/8104061).

`kubejs/client_scripts/presencejs_activity.js`

## Syntax

`PresenceJS.activity()`

`activity.toDiscordJson().toString()`

`PresenceJS.activity()` creates a local activity. Set `details` and `state` before calling `toDiscordJson()` to inspect the result.

## Example

```javascript
// Build activity data locally without connecting to Discord.
ClientEvents.loggedIn(event => {
	// Fill a new activity with two text fields.
	const activity = PresenceJS.activity()
	activity.details = 'Harvest'
	activity.state = 'In the orchard'
	console.info(activity.toDiscordJson().toString())
})
```

## What it does

This creates an activity and prints the details and state as JSON. The test kept Discord disconnected and sent no updates.
