---
title: "Read the point hit by a ray"
topic_id: core.server.ray-hit-vector
kind: reference
folders:
  - server_scripts
---

On a block hit, `result.hit.x()`, `y()` and `z()` exposed the contact vector. The ray entered the stone block on its north face at z = 4. A closer entity supplied a hit vector with no block or facing. A miss returned null for the vector, block, entity and facing.
