---
title: "Keep Painter objects in a separate collection"
topic_id: core.client.painter-storage
kind: reference
folders:
  - client_scripts
---

A PainterObjectStorage created for the current Painter kept its objects separate from the main display. Its createScreenObjects method returned an array of the current objects. The array kept its length after entries were removed from the collection.
