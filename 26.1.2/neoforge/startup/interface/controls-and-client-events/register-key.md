---
title: Register a key binding
topic_id: core.startup.register-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-key.example
section: Startup scripts
related:
  - core.client.logout
  - core.client.tick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.register(id).inGame().defaultKey(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'queue_audit_core'` | Identifier to register. |
| `key` | `'KEY_F12'` | Key to look up or store. |

`event.register(id, key).inGame()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example_log'` | Identifier to register. |
| `key` | `'KEY_F8'` | Key to look up or store. |

Inside `KeyBindEvents.registry`, use `event.register(id).inGame().defaultKey(key)` or `event.register(id, key).inGame()`. The client listener uses the binding ID, not the key name.

## Examples

```javascript
// Register the content below during startup.
KeyBindEvents.registry(event => {
	// Register using the values below.
	event.register('queue_audit_core').inGame().defaultKey('KEY_F12')
})
```

## What it does

Registers an in-game binding with F12 as the default key. Restart the client and add [the client listeners](../../../client/interface/controls-and-client-events/key-events.md) to count presses, held ticks and releases.

## Set the default during registration

```javascript
// Register the content below during startup.
KeyBindEvents.registry(event => {
	// Register using the values below.
	// Key name, default key.
	event.register('example_log', 'KEY_F8').inGame()
})
```

This two-argument form registered a separate binding with F8 as its default.
