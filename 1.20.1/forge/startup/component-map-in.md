---
title: "Transform a component before reading"
topic_id: core.startup.component-map-in
kind: reference
folders:
  - startup_scripts
---

On a string component, `mapIn(v => 'raw_' + v)` changed diamond to raw_diamond before reading. The unmodified component still returned diamond.
