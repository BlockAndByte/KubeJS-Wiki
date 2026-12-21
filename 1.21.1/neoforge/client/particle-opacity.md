---
title: "Set particle opacity"
topic_id: core.client.particle-opacity
kind: reference
folders:
  - client_scripts
---

On a `KubeAnimatedParticle`, `setColor(color)` changes the color and keeps the current opacity. Use `setColor(color, true)` to copy the color’s alpha as well.

With `SimpleColorWithAlpha` and the packed value `0x4000FF00`, the particle reported green with opacity 64/255, about 25%. The one-argument call left an opaque particle opaque.

## Issues

> In this build, `Color.rgba(0, 255, 0, 128)` produced `#00FF00`. The particle remained fully opaque even when asked to copy the alpha. The check read the particle’s stored values.
