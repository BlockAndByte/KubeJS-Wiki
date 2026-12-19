---
title: "Cancel a timer by ID"
topic_id: core.server.timer-id
kind: reference
folders:
  - server_scripts
---

The scheduler returned by `event.server.getScheduledEvents()` accepted `queue.clear(handle.id)` both immediately after scheduling and after the task had moved to the active queue. Neither canceled callback ran.
