---
title: "Run work in the background"
topic_id: core.server.run-async
kind: reference
folders:
  - server_scripts
---

The callback passed to `Utils.runAsync()` added four to an atomic counter. The tick handler checked `jobA.isDone()` before reading the result. Keep world changes on the server thread.

## Issues

Calling `join()` on unfinished work inside the same loaded callback stalled the test server until its watchdog shut it down. Return from the callback and check completion on later ticks. The Java helper `RecipesEventJS.runInParallel(Runnable)` also stalled the server when given a JavaScript callback during `ServerEvents.loaded`.
