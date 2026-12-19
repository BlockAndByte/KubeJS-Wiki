---
title: "Isolate drawing transforms"
topic_id: core.client.paint-matrix
kind: reference
folders:
  - client_scripts
---

Use `event.push()` before changing the drawing matrix and `event.pop()` in a finally block to restore it. Translating by four and five, scaling by two and three and multiplying by a unit translation produced offsets of six and eight. Popping restored the original matrix.
