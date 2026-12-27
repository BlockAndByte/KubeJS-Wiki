---
title: Count key presses and releases
topic_id: core.client.key-events
kind: guide
folders:
  - client_scripts
examples:
  - core.client.key-events.example
section: Client scripts
related:
  - core.client.login
  - core.client.logout
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`KeyBindEvents.pressed(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'queue_audit_core'` | Identifies the entry. |
| `callback` | `() => { … }` | Runs when `KeyBindEvents.pressed` fires. |

`KeyBindEvents.tick(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'queue_audit_core'` | Identifies the entry. |
| `callback` | `() => { … }` | Runs when `KeyBindEvents.tick` fires. |

`KeyBindEvents.released(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'queue_audit_core'` | Identifies the entry. |
| `callback` | `() => { … }` | Runs when `KeyBindEvents.released` fires. |

Use the same binding ID in `KeyBindEvents.pressed(id, callback)`, `KeyBindEvents.tick(id, callback)` and `KeyBindEvents.released(id, callback)`. The first example counts activity on `queue_audit_core` (F12 by default). The second logs `example_log` (F8 by default). Register the matching binding at startup first.

## Examples

```javascript
// Count new key presses.
let queueCoreKeyPressed = 0
// Count ticks with the key held down.
let queueCoreKeyHeld = 0
// Count key releases.
let queueCoreKeyReleased = 0

// Handle KeyBindEvents.pressed with the callback below.
// ID, key handler.
KeyBindEvents.pressed('queue_audit_core', () => queueCoreKeyPressed++)
// Run this handler on each matching game tick.
// Key binding ID, tick handler.
KeyBindEvents.tick('queue_audit_core', () => queueCoreKeyHeld++)
// Handle KeyBindEvents.released with the callback below.
// ID, key handler.
KeyBindEvents.released('queue_audit_core', () => queueCoreKeyReleased++)
```

## What it does

Holding F8 for nine ticks printed `Example pressed`, then held counts from 0 through 8, followed by `Example released 9`.

First [register the key](../../../startup/interface/controls-and-client-events/register-key.md). These counters record presses, ticks while held and releases separately. One test press produced one press, eight held ticks and one release. The tick count varies with how long you hold the key.

## Read the tick count

Use the second binding from [Register a key binding](../../../startup/interface/controls-and-client-events/register-key.md) for this example.

```javascript
// Handle KeyBindEvents.pressed with the callback below.
// ID, key handler.
KeyBindEvents.pressed('example_log', () => console.info('Example pressed'))
// Run this handler on each matching game tick.
// Key binding ID, tick handler.
KeyBindEvents.tick('example_log', event => console.info('Example held ' + event.ticks))
// Handle KeyBindEvents.released with the callback below.
// ID, key handler.
KeyBindEvents.released('example_log', event => console.info('Example released ' + event.ticks))
```

Read `event.ticks` in either callback. It gives the same count as `event.getTicks()`. A fresh event starts at zero. With a count of 4 on the held event and 9 on release, the two callbacks logged 4 and 9 respectively.

## Switch away from Minecraft

With pause on focus loss turned off, the F12 binding was up while another window had focus. After returning to Minecraft, holding F12 again produced one press, repeated ticks and one release. The key did not stay stuck down.
