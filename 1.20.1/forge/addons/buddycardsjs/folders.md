---
title: "Look up Buddycards folders"
topic_id: addon.buddycardsjs.folders
kind: guide
addon_id: buddycardsjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.buddycardsjs.folders.example1
---

Requires [BuddycardsJS 0.3.0](https://modrinth.com/mod/buddycardsjs/version/djpU1an3).

`kubejs/server_scripts/buddycardsjs_folders.js`

## What it does

The helper returned `data` and `assets` for the two folder names in the test instance.

```javascript
// Read the data and resource folder names.
ServerEvents.loaded(event => {
	// Load the addon's path helper.
	const paths = Java.loadClass('pagan.buddycardsjs.util.PathsUtil')
	console.info(paths.dataRoot().fileName.toString())
	console.info(paths.assetsRoot().fileName.toString())
})
```
