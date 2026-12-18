---
layout: wiki
title: "Check for a script folder"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Test whether a relative folder exists without changing its contents.

```javascript
// Check for the folder containing this script when a player joins.
PlayerEvents.loggedIn(event => {
	console.info('Server folder exists ' + FilesJS.exists('kubejs/server_scripts'))
})
```

## What it does

The path is relative to the game directory. The check finds the server scripts folder.
