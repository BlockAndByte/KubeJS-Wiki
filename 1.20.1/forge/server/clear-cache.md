---
title: "Refresh cached block state"
topic_id: core.server.clear-cache
kind: reference
folders:
  - server_scripts
---

After replacing an oak log with a birch log, a second reference still returned oak. Calling `clearCache()` on that reference refreshed the ID to birch.
