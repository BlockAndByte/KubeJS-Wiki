---
title: "Stop a repeating client timer"
topic_id: core.client.clear-interval
kind: reference
folders:
  - client_scripts
---

The client scheduled a callback with `setInterval(callback, Duration.ofMillis(100))`. Passing its ID to `clearInterval()` inside the third invocation stopped the counter at three.
