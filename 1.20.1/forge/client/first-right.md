---
title: "Detect a use click"
topic_id: core.client.first-right
kind: guide
folders:
  - client_scripts
examples:
  - core.client.first-right.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/first-right.js`

## Syntax

`ItemEvents.firstRightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Selects the target of the call. |
| `callback` | `event => { … }` | Runs when `ItemEvents.firstRightClicked` fires. |

Hold a stick in the main hand and press the use button. The target selects the stick and the callback logs the hand. This file registers only the client listener. The server observation used a separate listener.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.firstRightClicked('minecraft:stick', event =>
	console.info('client right ' + event.hand)
)
```

## What it does

With a stick equipped, a queued use click fired the stick listener once on each side. Both reported `MAIN_HAND`. Keep gameplay actions on one side to avoid applying them twice.
