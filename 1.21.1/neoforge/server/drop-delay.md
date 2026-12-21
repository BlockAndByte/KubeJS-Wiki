---
title: "Change a dropped item’s pickup delay"
topic_id: core.server.drop-delay
kind: reference
folders:
  - server_scripts
---

Call these methods on the dropped item entity. They change the entity’s `PickupDelay` value.

| Method | Delay in ticks |
| --- | --- |
| `setDefaultPickUpDelay()` | 10 |
| `setNoPickUpDelay()` | 0 |
| `setInfinitePickUpDelay()` | 32767 |

The capital U in `PickUp` is part of the method name. The values were read from a dropped diamond hoe’s entity data.
