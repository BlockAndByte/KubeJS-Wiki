---
title: "Access the current drawing context"
topic_id: core.client.paint-frame-fields
kind: reference
folders:
  - client_scripts
---

In `ClientEvents.paintScreen`, `event.mc` matched `Client` and `event.font` matched its font. The graphics pose matched `event.matrices`, and `event.tesselator.getBuilder()` matched `event.buffer`. The same frame exposed `Painter`, the current screen and a delta between zero and one.
