---
title: "Find a player in a level"
topic_id: core.server.find-entity
kind: reference
folders:
  - server_scripts
---

For a player in the Overworld, use `server.overworld()` as the level. Both `level.getEntityByUUID(player.uuid)` and `level.getEntityByNetworkID(player.id)` returned the same player. A missing network ID returned `null`.

To limit the search to an area, use `level.getEntitiesWithin(box)`. The player appeared in their own bounding box and disappeared from the results when the search box moved 100 blocks away.
