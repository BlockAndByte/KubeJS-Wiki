---
title: "Identify a painted icon\u2019s texture atlas"
topic_id: core.client.painted-atlas
kind: reference
folders:
  - client_scripts
---

After the diamond hoe icon drew, `Painter.getObject('tool').textureAtlas` matched the atlas returned by the client model manager for the same object’s `atlas` ID. Here `tool` is the ID supplied to `Painter.paint()`.
