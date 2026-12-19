---
title: "Restore an item attribute map"
topic_id: core.server.attribute-map-restore
kind: reference
folders:
  - server_scripts
---

Save the original map before requesting a mutable one. Calling `item.kjs$setAttributeMap(original)` in a finally block restored both entries on all four tested items.
