---
title: "Check the image format for an item, block or fluid"
topic_id: core.client.web-image-formats
kind: reference
folders:
  - client_scripts
---

KubeJS can render a single registry entry as a PNG. For each of the three tags below, the image generator combined the entries into an animated GIF.

| Input | Image returned | Frame count |
| --- | --- | ---: |
| Diamond hoe | 32 × 32 PNG | 1 |
| Stone | 32 × 32 PNG | 1 |
| Water | 32 × 32 PNG | 1 |
| `#minecraft:coals` item tag | 16 × 16 GIF | 2 |
| `#minecraft:stone_bricks` block tag | 16 × 16 GIF | 4 |
| `#minecraft:water` fluid tag | 16 × 16 GIF | 2 |

The image handlers returned HTTP 400 for the invalid sizes tested, 0 and 1025 pixels, and HTTP 404 for unknown tags. These checks used the handlers directly inside the client. They do not establish whether the web server is running or accessible from a browser.
