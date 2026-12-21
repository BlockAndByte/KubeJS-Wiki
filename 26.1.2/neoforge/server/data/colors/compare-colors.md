---
title: Compare packed color formats
topic_id: core.compare-colors
kind: reference
folders:
  - server_scripts
section: Server scripts
---

Choose a format based on whether the destination needs transparency. The RGB and firework examples use red 12, green 34 and blue 56.

| Format | Result |
| --- | --- |
| [RGB](text-format-get-rgb.md) | 795192, without alpha |
| [ARGB](text-format-get-argb.md) | `-15982024` with alpha 255 despite an input of 128 |
| [Firework RGB](text-format-firework.md) | 795192 |
| [Named red as text](text-color-map.md) | `#FFFF5555` |
| [Named color helpers](text-colors.md) | Serialized text for each of the 16 colors |
