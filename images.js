/* ============================================================
   IMAGE MANIFEST
   ------------------------------------------------------------
   Two ways to provide your memes / stickers:

   OPTION A (easiest)
   ------------------
   Name your files 1.png, 2.png, 3.png… (or .jpg) inside
   each folder. Leave this file exactly as-is — the game will
   auto-detect them on first use.

   OPTION B
   --------
   List the exact filenames below (spaces / emojis / any name).

   Folder layout:
     b/c/  -> Burhanuddin · correct answers
     b/f/  -> Burhanuddin · wrong / timeout
     f/c/  -> Fatema       · correct answers
     f/f/  -> Fatema       · wrong / timeout
   ============================================================ */

window.IMAGE_MANIFEST = {
  b: {
    c: [],   // e.g. ['great.png', 'nice1.jpg', 'boom.png']
    f: []
  },
  f: {
    c: [],
    f: []
  }
};