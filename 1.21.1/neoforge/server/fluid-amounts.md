---
title: "Write a fluid amount"
topic_id: core.server.fluid-amounts
kind: reference
folders:
  - server_scripts
---

For a KubeJS fluid string, put the amount before `x` and the fluid ID after it. A bare number counts millibuckets. Add `B` for buckets.

| Fluid string | Amount |
| --- | ---: |
| `minecraft:water` | 1,000 mB |
| `250x minecraft:water` | 250 mB |
| `1B/2x minecraft:water` | 500 mB |
| `0.125B x minecraft:water` | 125 mB |

## What it does

A 500 mB water stack matched a sized ingredient requiring 500 mB. The same stack fell short of a one-bucket requirement. To represent an empty stack in the fluid parser, use `-`. The parser rejected `0x minecraft:water`.
