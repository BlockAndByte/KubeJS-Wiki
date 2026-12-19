---
title: "Schedule a task from a running callback"
topic_id: core.server.nested-delay
kind: reference
folders:
  - server_scripts
---

A task with zero delay added inside a tick callback ran on the next queue update. In the isolated scheduler, a repeating callback ran at ticks 102 and 104 and the nested task ran once at 103. The queues emptied after cancellation.
