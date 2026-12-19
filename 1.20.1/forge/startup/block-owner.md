---
title: "Find the builder for a placed block"
topic_id: core.startup.block-owner
kind: reference
folders:
  - startup_scripts
---

For a basic custom block, the placement callback's minecraftBlock matched the block read through blockState.block after placement. Its blockBuilder and the item builder's blockBuilder both pointed to the original builder.
