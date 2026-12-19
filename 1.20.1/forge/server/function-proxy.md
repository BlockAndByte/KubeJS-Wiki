---
title: "Adapt a callback to a Java supplier"
topic_id: core.server.function-proxy
kind: reference
folders:
  - server_scripts
---

Calling `UtilsJS.makeFunctionProxy(console.scriptType, Supplier, callback)` created a Java supplier. The callback first ran when `get()` was called. Two calls returned 1 and 2 from the same counter.
