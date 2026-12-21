---
title: "Handle chest menu clicks"
topic_id: core.server.chest-clicks
kind: reference
folders:
  - server_scripts
---

Use `gui.getSlot(x, y)` to select a chest menu slot. The top-left slot is `(0, 0)`. Attach a callback to the slot for the action you want to handle.

| Action | Slot callback setter | Click type | Button |
| --- | --- | --- | --- |
| Left | `setLeftClicked` | `PICKUP` | 0 |
| Right | `setRightClicked` | `PICKUP` | 1 |
| Middle | `setMiddleClicked` | `CLONE` | 2 |
| Shift and left | `setShiftLeftClicked` | `QUICK_MOVE` | 0 |
| Shift and right | `setShiftRightClicked` | `QUICK_MOVE` | 1 |
| Swap | `setSwapped` | `SWAP` | Any |
| Drop | `setThrown` | `THROW` | Any |
| Double | `setDoubleClicked` | `PICKUP_ALL` | Any |

## What it does

These setters handle the matching click and stop the menu-wide `anyClicked` callback. For more control, use `slot.clicked(type, button, callback, autoHandle)`. With `autoHandle` set to `false`, the menu-wide callback runs too unless the slot callback calls `event.setHandled()`.

Use `slot.resetClickHandlers()` to clear that slot’s handlers. The menu-wide callback still works. The checks sent click events to the server menu directly.
