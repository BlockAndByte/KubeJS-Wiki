---
title: Check for a script folder
topic_id: addon.filesjs.filesjs-directory
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.filesjs-directory.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Test whether a relative folder exists without changing its contents.

## Syntax

`FilesJS.exists(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `'kubejs/server_scripts'` | Location of the resource or file. |

`FilesJS.exists(path)` checks a path relative to the game directory. Join the world to trigger the check.

## Example

```javascript
// Check for the folder containing this script when a player joins.
PlayerEvents.loggedIn(event => {
	console.info('Server folder exists ' + FilesJS.exists('kubejs/server_scripts'))
})
```

## What it does

The path is relative to the game directory. Here the path resolves to the server scripts folder.
