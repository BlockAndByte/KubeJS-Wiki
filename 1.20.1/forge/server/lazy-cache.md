---
title: "Refresh a cached value"
topic_id: core.server.lazy-cache
kind: reference
folders:
  - server_scripts
---

Load dev.latvian.mods.kubejs.util.Lazy with Java.loadClass. Lazy.of with a supplier cached its result until forget() was called. For a supplier given a 100 millisecond expiry, three reads after expiry invoked the supplier three times.
