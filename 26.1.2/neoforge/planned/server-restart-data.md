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
  - core.server.nbt-compound
  - core.server.nbt-list
  - core.server.nbt-convert
  - core.server.nbt-decimals
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Join a world, save and quit, then reopen it and check the server log. Use a fresh save to see the first result.

```javascript
// Read the saved marker before changing it
PlayerEvents.loggedIn(event => {
	// Get the data shared by this server
	const data = event.server.persistentData
	// Use a fallback when the key is absent
	const prior = data.getStringOr('session_probe_server', 'absent')
	console.info(prior)
	if (prior === 'absent') data.putString('session_probe_server', 'saved_726')
})
```

## What it does

The first login prints `absent`. Restarting Minecraft and opening the same save prints `saved_726`. Separate markers also survived on the overworld and player. A dedicated development server retained a server marker between two launches.
