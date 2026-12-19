---
title: "Run a native Java task on the recipe pool"
topic_id: core.server.parallel-java
kind: reference
folders:
  - server_scripts
---

Both overloads of `RecipesEventJS.runInParallel()` completed with native Java tasks. A FutureTask passed as a Runnable finished with ok. A Callable returned finished.

## Issues

Passing a JavaScript callback as the Runnable inside `ServerEvents.loaded` stalled the server until its watchdog shut it down. For JavaScript work use the asynchronous helper and check completion in a later tick.
