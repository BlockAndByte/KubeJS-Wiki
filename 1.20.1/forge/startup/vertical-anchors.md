---
title: "Resolve a world generation height"
topic_id: core.startup.vertical-anchors
kind: reference
folders:
  - startup_scripts
---

WorldgenEvents.add exposes event.anchors. In the tested flat world the generation context started at 0 and had a depth of 384. bottom() resolved to 0, aboveBottom(5) to 5, absolute(17) to 17, belowTop(7) to 376 and top() to 383. The world build limits differed. Read the generation context before assuming a height.
