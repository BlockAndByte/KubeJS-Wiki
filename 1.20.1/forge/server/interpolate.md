---
title: "Interpolate between numbers"
topic_id: core.server.interpolate
kind: reference
folders:
  - server_scripts
---

For endpoints zero and ten, `KMath.lerp(1.5, 0, 10)` returned 15. Using `clampedLerp` with the same arguments stopped at ten. Mapping five from the interval zero through ten to the interval ten through thirty returned twenty.
