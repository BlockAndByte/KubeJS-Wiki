---
title: "Repeat a duration through the scheduler"
topic_id: core.server.duration-queue
kind: reference
folders:
  - server_scripts
---

The direct scheduler call `queue.schedule(delay, true, callback)` accepted a Java duration of five milliseconds and a repeating flag. The callback cleared its own handle on the third call and stopped repeating.
