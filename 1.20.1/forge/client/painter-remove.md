---
title: "Remove a Painter object by ID"
topic_id: core.client.painter-remove
kind: reference
folders:
  - client_scripts
---

`Painter.paint({a: {remove: true}})` removed the text object a and left rectangle b in place. The wildcard update `Painter.paint({'*': {remove: true}})` cleared the remaining object.
