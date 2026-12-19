---
title: "Submit rectangles to the drawing buffer"
topic_id: core.client.paint-rectangle
kind: reference
folders:
  - client_scripts
---

The test used `event['beginQuads(boolean)'](false)` for a solid rectangle and true for a textured rectangle. The rectangle takes X, Y, Z, width, height and color. For a texture, append the starting and ending U and V coordinates. Calling `event.end()` closed the buffer. This check did not assess the rendered pixels.
