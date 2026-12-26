---
title: "Detect an attack click"
topic_id: core.client.first-left
kind: guide
folders:
  - client_scripts
examples:
  - core.client.first-left.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/first-left.js`

## Syntax

`ItemEvents.firstLeftClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `ItemEvents.firstLeftClicked` fires. |

Hold a stick in the main hand and press the attack button. The target selects the stick and the callback logs the hand. This file registers only the client listener. The server observation used a separate listener.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.firstLeftClicked('minecraft:stick', event =>
	console.info('client left ' + event.hand)
)
```

## What it does

With a stick equipped, a queued attack click fired the stick listener once on the client and once on the integrated server. Both reported `MAIN_HAND` in `event.hand`.
