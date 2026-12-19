---
title: "Draw an opaque black rectangle"
topic_id: core.client.opaque-black
kind: reference
folders:
  - client_scripts
---

Use `#FF000000` or the signed integer `-16777216` for an opaque black Painter rectangle. Both produced black pixels over a white background.

## Issues

The six-digit value `#000000` produced alpha zero. The background stayed white where the rectangle should have appeared.
