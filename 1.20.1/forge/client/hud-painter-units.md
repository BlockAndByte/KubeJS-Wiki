---
title: "Read Painter units during HUD drawing"
topic_id: core.client.hud-painter-units
kind: reference
folders:
  - client_scripts
---

In `ClientEvents.paintScreen`, `event.painter.screenWidthUnit.getFloat(event)` and `screenHeightUnit.getFloat(event)` matched the scaled frame size. The mouse units pointed to the center of the HUD, and `deltaUnit` matched the frame delta. The default line size was at least 2.5.
