# Retarget viewer - same gesture, two rigs

Offline demo. No CDN, no internet, no install beyond Python.

    python -m http.server 8130
    # open http://localhost:8130

Buttons: **Wave A** (source action), **Wave B** (renamed bones, baked action),
**Both**, **Reset**. Drag to orbit.

## What is in the GLB

`demo.glb` (95,372 bytes) contains two skinned rigs and two animations:

| animation | rig | bone names | how it is driven |
|---|---|---|---|
| `Gesture` | AvatarA (left, blue) | `Hips`, `LeftArm`, ... | the authored 20-frame action |
| `Gesture_B` | AvatarB (right, orange) | `mixamorig:hips`, `mixamorig:leftarm`, ... | constraint-copy + bake from A |

Both clips are 20 frames and 51 channels. Playing `Both` runs the same motion
on the two rigs at the same time.

## What this proves, and what it does not

Proves: the baked action reproduces the gesture on a skeleton whose bone names
all differ, without re-keyframing.

Does not prove arbitrary retargeting. The two rigs share a rest pose, bone
lengths and bone axes; a downloaded Mixamo rig with different rest orientation
is a different job, and `WORKFLOW.md` in the full kit documents the refusals.
The motion's *readability* is your judgement, not the checker's.

## Terms

Evaluation only. The full kit (`.blend` fixtures, baked outputs, scripts,
`WORKFLOW.md`) ships under a written agreement - escrow on Base or Taskmarket
direct hire - at 20 USDC, released after you reproduce the two-avatar test.
Commercial use is licensed after payment.
