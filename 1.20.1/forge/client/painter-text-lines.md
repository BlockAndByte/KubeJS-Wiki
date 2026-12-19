---
title: "Move a multiline label"
topic_id: core.client.painter-text-lines
kind: reference
folders:
  - client_scripts
---

The label moved from (5, 7) to (7, 6) with `moveX: 2` and `moveY: -1`. Centering, scale, shadow and line spacing stayed unchanged.

## Issues

A position-only update replaced the two text entries with a single entry. Include `textLines: ['Tools', 'Ready']` in the movement update to keep both lines.
