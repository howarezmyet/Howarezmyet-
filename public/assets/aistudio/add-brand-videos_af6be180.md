You are editing my existing portfolio website. ONLY ADD the videos below to two brand pages.

Strict rules:
- Do not change, remove, rename, restyle or reorder any existing content, code, colors, fonts or links.
- Only insert new code. Do not rewrite or reformat existing files.
- Insert each block at the end of the matching brand page/section, before its closing tag.
- If the site is React or another framework, convert the HTML to its syntax without touching anything else.
- Use the video files I uploaded. Rename them as written below, or update only the src paths.
- After editing, list exactly which lines you added.

1) El Benna (البنة) brand page:

<div class="bv-grid">
  <video class="bv-video" src="videos/elbenna-1.mp4" controls playsinline preload="metadata"></video>
  <video class="bv-video" src="videos/elbenna-2.mp4" controls playsinline preload="metadata"></video>
  <video class="bv-video" src="videos/elbenna-3.mp4" controls playsinline preload="metadata"></video>
</div>

2) Fleura Mug brand page:

<div class="bv-grid">
  <video class="bv-video" src="videos/fleura-1.mp4" controls playsinline preload="metadata"></video>
  <video class="bv-video" src="videos/fleura-2.mp4" controls playsinline preload="metadata"></video>
</div>

3) Add this CSS once (new classes only):

.bv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 24px 0;
  align-items: start;
}
.bv-video {
  width: 100%;
  max-height: 75vh;
  height: auto;
  border-radius: 12px;
}
