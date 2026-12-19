---
title: "Read a tick duration"
topic_id: core.server.tick-duration-units
kind: reference
folders:
  - server_scripts
---

The Java helper `UtilsJS.getTemporalAmount("8t")` returned a tick duration. Copying its `units` into a Java `ArrayList` exposed one time-based unit lasting 50 milliseconds.

## Issues

For eight ticks, `ticks()` returned 8 but `get(unit)` returned 0. Use `ticks()` for the tick count.
