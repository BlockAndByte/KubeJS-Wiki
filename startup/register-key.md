---
layout: wiki
title: "Register a key binding"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
KeyBindEvents.registry(event => {
	// Register using the values below.
	event.register('queue_audit_core').inGame().defaultKey('KEY_F12')
})
```

## What it does

Registers an in-game binding with F12 as the default key. Restart the client and add [the client listeners](../client/key-events.md) to count presses, held ticks and releases.

## Set the default during registration

```javascript
// Register the content below during startup.
KeyBindEvents.registry(event => {
	// Register using the values below.
	event.register('example_log', 'KEY_F8').inGame()
})
```

This two-argument form registered a separate binding with F8 as its default.
