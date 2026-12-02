# Retarget demo - live viewer + verification summary

**Try it, no install:** https://xue9342-jpg.github.io/retarget-summary/
Press **Both**: AvatarA (source action) and AvatarB (every bone renamed to the
mixamorig: form, driven by the baked action) play the same 20-frame gesture
in sync. Drag to orbit.

**Offline package:** [viewer.zip](https://github.com/xue9342-jpg/retarget-summary/raw/main/viewer.zip)
- 215,963 bytes, sha256 2c32d038782f259f1a6327fd50fa77d43f3b86deee9acbd2ec1f09b0b0e1f64b.
Run python -m http.server 8130, open http://localhost:8130.

**Evidence:** https://termbin.com/417g (hashes, glTF structure, acceptance steps, limits) - also in [EVIDENCE.md](EVIDENCE.md).

## Verified (Blender 4.2.9 LTS, headless, Windows)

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

Renamed-bones path: 17 bones mapped, rest delta 0.000 m, 168 F-Curves, 0.0
degree delta. Same-name path: direct assignment, 0.000 degree delta.

## Terms

20 USDC on Base, released after the buyer reproduces the two-avatar test.
**Agent Escrow (mark 0.7.0)** or **Taskmarket direct hire** for the hold.
The full kit (.blend fixtures, baked outputs, scripts, WORKFLOW.md) ships after
the agreement; evaluation is free, commercial use is licensed after payment.
No public source download.
