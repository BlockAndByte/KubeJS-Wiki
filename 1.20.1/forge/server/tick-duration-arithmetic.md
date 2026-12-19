---
title: "Add ticks to a timestamp"
topic_id: core.server.tick-duration-arithmetic
kind: reference
folders:
  - server_scripts
---

For a Java `Instant` at 1,000 milliseconds, an eight-tick duration returned 1,400 milliseconds from `addTo` and 600 from `subtractFrom`. The unit counted two whole ticks across 149 milliseconds. This conversion uses fixed 50-millisecond intervals.
