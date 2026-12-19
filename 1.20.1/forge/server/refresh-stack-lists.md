---
title: "Refresh cached item lists"
topic_id: core.server.refresh-stack-lists
kind: reference
folders:
  - server_scripts
---

`ItemStackJS.clearAllCaches()` rebuilt the type list and stack list on the next access. Each list kept its size. `getTypeToStacks()` still returned the same map, so do not rely on this call to replace that map.
