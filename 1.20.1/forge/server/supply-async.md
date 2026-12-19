---
title: "Read a background result"
topic_id: core.server.supply-async
kind: reference
folders:
  - server_scripts
---

The future returned by `Utils.supplyAsync(() => 21 * 2)` yielded 42. The server tick handler waited for `isDone()` before reading the value with `join()`.
