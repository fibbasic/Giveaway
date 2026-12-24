# Production Brief — `decoy-drink`

- **Deliverable:** Clean 1080×1920 MP4 (no captions) with mastered stereo SFX & music bed ready for user's ElevenLabs voiceover.
- **Engine:** `animation-engine` (ModernGL, headless `EGL` software rendering in CI).
- **Audio Bed:** 40.0s silent carrier MP3 passed to `engine.audio.mix(scene, voice, scene.frames(), out_wav)` so only `music=1` + 24 `scene.cues` are rendered, mastered to ~-14.3 LUFS / -2.1 dBFS peak (48 kHz stereo AAC 256k).
- **Script (`script.txt`):** 110 words timed cleanly across 40.0s (~165 WPM).
- **GitHub Actions:** Run **Render Decoy Drink 1080p (NoCodeHack Engine)** (`render-decoy-drink-engine.yml`).
- **Pre-publish checklist:** Verify rendered `decoy_drink_1080p_sfx.mp4` awning (`w=6.8, z=-7.8`) and `baker` / `pip` rim checks after running full `engine check` in CI or local venv.
