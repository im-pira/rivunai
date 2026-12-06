# Retro Skeuomo is hidden from the public site

The source stays here, but the item is not published because its sample
playlist streams third-party previews and artwork from Apple's servers.

- The manifest entry lives in `registry.hidden.json`, not `registry.json`, so
  it is absent from the catalogue, search, docs and `/r/`.
- The detail preview, example, landing-page scene and props notes were removed
  in the commit "chore: hide Retro Skeuomo from the public site".

To restore it, first replace `tracks.ts` with media you have rights to, then
run `git revert <that commit>`, which also moves the manifest entry back.
Do not restore it with the Apple tracks.
