---
title: "Check the local avatar"
topic_id: addon.kubejs-figura.avatar
kind: guide
addon_id: kubejs-figura
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-figura.avatar.example1
---

Requires [KubeJS Figura 0.0.7](https://modrinth.com/mod/kubejs-figura/version/tX9ea1hM).

`kubejs/client_scripts/kubejs-figura_avatar.js`

## Syntax

Call `isAvatarLoaded()` on the loaded `AvatarTrigger` class to sample the local avatar state at login.

## Example

```javascript
// Check the local avatar when a world loads.
ClientEvents.loggedIn(event => {
	// Load the addon's avatar helper.
	const avatars = Java.loadClass('com.confect1on.kubejs_figura.AvatarTrigger')
	console.info(avatars.isAvatarLoaded())
})
```

## What it does

The helper returned false when no avatar was loaded. It reads the client state without requesting an upload.
