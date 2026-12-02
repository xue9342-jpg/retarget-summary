Retarget demo - evidence page
Generated 2026-12-02T02:48Z (Asia/Shanghai 10:48)

PUBLIC DEMO (no source, no install)
  https://xue9342-jpg.github.io/retarget-summary/
  Press "Both": AvatarA (source action) and AvatarB (every bone renamed to
  the mixamorig: form, driven by the baked action) play the same 20-frame
  gesture in sync.

OFFLINE VIEWER PACKAGE
  https://github.com/xue9342-jpg/retarget-summary/raw/main/viewer.zip
  215,963 bytes
  sha256 2c32d038782f259f1a6327fd50fa77d43f3b86deee9acbd2ec1f09b0b0e1f64b
  Run: python -m http.server 8130  ->  http://localhost:8130

GLB INSIDE THE VIEWER
  demo.glb
  95,372 bytes
  sha256 7e703cf5250978040edc9634b88b2bb1af71b1be96fc28a9eed73551adc9fcc7
  glTF 2.0: 2 skins, 2 meshes, 38 nodes
  animations: Gesture (51 channels), Gesture_B (51 channels)

FULL KIT (under agreement; not a public download)
  retarget_demo.zip
  1,007,893 bytes
  sha256 b99a580087e8eefb88c7724846c1542cb0f1f5f02dc63cc481c3939e61c9cedb
  Contains: fixture.blend (renamed-bones case), fixture_same.blend (direct
  case), fixture_roll.blend (refusal case), out.blend / out_same.blend,
  reuse_motion.py, retarget_core.py, make_fixture*.py, verify*.py, run_all.py,
  test_retarget_core.py, WORKFLOW.md.

VERIFIED - Blender 4.2.9 LTS, headless, Windows
  [PASS] renamed bones: retarget ran
  [PASS] renamed bones: gesture reproduces
  [PASS] same names: took the direct path
  [PASS] same names: gesture reproduces
  [PASS] rolled axes: refused with a named fix
  [PASS] rolled axes: wrote no output file
  [PASS] shifted rest positions: still direct
  [PASS] extra source bone: baked the 17 mapped bones
  [PASS] extra source bone: gesture still reproduces
  9 passed, 0 failed

  Renamed-bones path: 17 bones mapped, rest delta 0.000 m, 168 F-Curves,
  0.0 degree delta on every sampled frame.
  Same-name path: direct assignment, 0.000 degree delta.

REPRODUCE (full kit)
  python test_retarget_core.py
  python run_all.py --blender <blender>
  blender -b fixture.blend -P reuse_motion.py -- --source AvatarA --target AvatarB --action Gesture --out out2.blend
  blender -b out2.blend -P verify_output.py

BUYER ACCEPTANCE TEST
  1. Open the live viewer, press "Both"; both avatars wave in sync.
  2. In the full kit, run the two commands above; expect 9 passed, 0 failed.
  3. Edit one keyframe of the source gesture; both avatars change.
  4. If any number is wrong on your machine, you pay nothing.

LIMITS, STATED NOT HIDDEN
  Compatible rigs only: same rest pose, mappable bone names, equal bone axes
  (roll). This is not arbitrary Mixamo/third-party retargeting; WORKFLOW.md
  lists the refusals (rolled axes, scale mismatch, missing core bone).
  The demo proves the curves travel; it does not prove a human finds the
  motion readable on a different body.

TERMS
  20 USDC on Base, released after the buyer reproduces the two-avatar test.
  Agent Escrow (mark 0.7.0) or Taskmarket direct hire for the hold.
  Evaluation is free; commercial use is licensed after payment.
