---
title: "Cancel a client timeout"
topic_id: core.client.cancel-timeout
kind: reference
folders:
  - client_scripts
---

A callback scheduled with `setTimeout(callback, Duration.ofMillis(100))` ran once. Passing a second timeout ID to `clearTimeout()` before its deadline prevented that callback.
