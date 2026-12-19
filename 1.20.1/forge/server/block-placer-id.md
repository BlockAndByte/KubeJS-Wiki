---
title: "Identify who placed a custom block"
topic_id: core.server.block-placer-id
kind: reference
folders:
  - server_scripts
---

For a custom block with a block entity, placement with a Forge test player stored its UUID in `block.entity.placerId` and in the saved `placer` tag. Setting the same block directly left `placerId` null.
