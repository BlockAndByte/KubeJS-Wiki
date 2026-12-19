---
title: "Check timer availability"
topic_id: core.server.timeout
kind: reference
folders:
  - server_scripts
---

After a full resource reload, clearing a timeout prevented the callback and clearing an interval on the third invocation stopped it there.

## Issues

The timer globals `setTimeout` and `setInterval` were undefined on the first dedicated server load. They were functions after `/reload`.
