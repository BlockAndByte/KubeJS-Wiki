---
title: "Cache a calculated value"
topic_id: core.server.lazy
kind: reference
folders:
  - server_scripts
---

Read a supplier with `Utils.lazy(supplier).get()`. Save the lazy object and call its `get()` method again to reuse the result. Both the normal and expiring versions called their suppliers only once across two immediate reads. Expiration itself was not measured.
