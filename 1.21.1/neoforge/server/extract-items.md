---
title: "Extract items from an inventory"
topic_id: core.server.extract-items
kind: reference
folders:
  - server_scripts
---

Use `event.player.inventory` in a player event. The final argument controls whether the inventory changes.

## Syntax

`inventory.extractItem(slot, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `3` | Choose the slot that contains five sticks. |
| `amount` | `2` | Request two sticks. |
| `simulate` | `true` | Preview the extraction without taking the sticks. |

The preview returned a stack of two and left five in the slot. Calling the same method with `false` left three sticks.
