---
layout: wiki
title: "Count key presses and releases"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Set the initial queue core key pressed value.
let queueCoreKeyPressed = 0
// Set the initial queue core key held value.
let queueCoreKeyHeld = 0
// Set the initial queue core key released value.
let queueCoreKeyReleased = 0

// Handle KeyBindEvents.pressed with the callback below.
KeyBindEvents.pressed('queue_audit_core', () => queueCoreKeyPressed++)
// Run this handler on each matching game tick.
KeyBindEvents.tick('queue_audit_core', () => queueCoreKeyHeld++)
// Handle KeyBindEvents.released with the callback below.
KeyBindEvents.released('queue_audit_core', () => queueCoreKeyReleased++)
```

## What it does

First [register the key](../startup/register-key.md). These counters record presses, ticks while held and releases separately. One test press produced one press, eight held ticks and one release. The tick count varies with how long you hold the key.

## Read the tick count

Use the second binding from [Register a key binding](../startup/register-key.md) for this example.

```javascript
// Handle KeyBindEvents.pressed with the callback below.
KeyBindEvents.pressed('example_log', () => console.info('Example pressed'))
// Run this handler on each matching game tick.
KeyBindEvents.tick('example_log', event => console.info('Example held ' + event.getTicks()))
// Handle KeyBindEvents.released with the callback below.
KeyBindEvents.released('example_log', event => console.info('Example released ' + event.getTicks()))
```

The held and released events expose `getTicks()`. Directly dispatching a fresh event without holding the key returned zero for both.
