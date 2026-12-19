---
title: "Rotate a drawing"
topic_id: core.client.paint-rotate
kind: reference
folders:
  - client_scripts
---

The calls `event.rotateDeg(90)` and `event.rotateRad(-1.57079632679)` canceled each other. The final matrix retained the requested translation and scaling.
