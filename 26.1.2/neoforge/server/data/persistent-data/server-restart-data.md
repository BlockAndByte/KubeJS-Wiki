---
title: Check persistent data after a restart
topic_id: core.planned.server-restart-data
kind: guide
folders:
  - server_scripts
examples:
  - core.planned.server-restart-data.example
section: Server scripts
script_folder: server
related:
  - core.scripting.persistent-data
  - core.server.entity-persistent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Join a world, save and quit, then reopen it and check the server log. Use a fresh save to see the first result.

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

`data.getStringOr(key, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'session_probe_server'` | Key to look up before using the fallback. |
| `fallback` | `'absent'` | Value used when the requested entry is missing. |

Receives the login event for the player who joined.

`data.getStringOr('session_probe_server', 'absent')` Key, fallback.

## Example

```javascript
// Read the saved marker before changing it
PlayerEvents.loggedIn(event => {
	// Get the data shared by this server
	const data = event.server.persistentData
	// Use a fallback when the key is absent
	// Key, fallback.
	const prior = data.getStringOr('session_probe_server', 'absent')
	console.info(prior)
	// Key, value.
	if (prior === 'absent') data.putString('session_probe_server', 'saved_726')
})
```

## What it does

When the key is missing, the first login prints `absent` and saves the marker. Restarting Minecraft and opening the same save prints `saved_726`. Separate markers also survived on the overworld and player. A dedicated development server retained a server marker between two launches.
