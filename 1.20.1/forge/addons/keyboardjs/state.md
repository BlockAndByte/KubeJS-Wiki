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

## Syntax

`Keyboard.pressed(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `Keys.F8` | Key to look up or store. |

`Keyboard.released(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `Keys.F8` | Key to look up or store. |

`Keyboard.pressed(key)` and `Keyboard.released(key)` sample the key when the client joins the world. The script checks F8 just once per login.

## Example

Install on the client.

```javascript
// Read F8 when the player enters the world.
ClientEvents.loggedIn(event => {
	console.info('F8 down ' + Keyboard.pressed(Keys.F8))
	console.info('F8 up ' + Keyboard.released(Keys.F8))
})
```

## What it does

When F8 was up, pressed returned false and released returned true. These calls read the current state, so released can be true before you press the key.
