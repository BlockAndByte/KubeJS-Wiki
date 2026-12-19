---
title: "Rotate a vector around an axis"
topic_id: core.server.axis-rotation
kind: reference
folders:
  - server_scripts
---

Both `RotationAxis.ZP.deg(90)` and `RotationAxis.ZP.rad(JavaMath.PI / 2)` rotated the positive X direction to positive Y after rounding. The degree check used a Matrix3f, and the radian check applied the quaternion directly.
