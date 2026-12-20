---
title: "Read the state of F8"
topic_id: addon.keyboardjs.state
kind: guide
addon_id: keyboardjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.keyboardjs.state.example1
---

Requires [KeyboardJS 1.0.0](https://modrinth.com/mod/keyboardjs/version/vFkhlsru).

`kubejs/client_scripts/keyboardjs_state.js`

## What it does

Install on the client. When F8 was up, pressed returned false and released returned true. These calls read the current state, so released can be true before you press the key.

```javascript
// Read F8 when the player enters the world.
ClientEvents.loggedIn(event => {
	console.info('F8 down ' + Keyboard.pressed(Keys.F8))
	console.info('F8 up ' + Keyboard.released(Keys.F8))
})
```
