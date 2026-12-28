# Project Atlas

Open `index.html` in the extracted folder. The website is self-contained and needs no build step.

If your browser restricts local files or storage, start a local server in this folder with Python 3 and open [the local site](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Camera

The wooden table, the relief map and the objects share a single WebGL scene. Zoom in to lower the camera toward the miniatures. Zoom all the way out for a vertical overhead view. Wheel, pinch, keyboard, zoom buttons and a tap on open ground follow the same tilt curve.

- Drag to pan. Use the wheel or pinch to zoom toward the pointer. Tap open ground to move closer or pull back.
- Right-drag, middle-drag or hold Shift while dragging. Move vertically to tilt and horizontally to turn. Manual tilt works from 21° to 90°. You can also hold Shift while scrolling. A manual tilt sets the angle at the current zoom. Zoom away and back to recover that angle. A new manual tilt replaces it.
- On a touchscreen, drag with one finger to pan. Slide two fingers up or down together to tilt, twist to turn, and pinch to zoom.
- Use the orbit button next to the tilt slider to turn and tilt with one finger or the left mouse button. Press it again to pan.
- Use W A S D or arrows to pan, Q and E to turn, R and F to tilt, and + or − for zoom. The compass, the eyes at the top or the Home key resets the camera and clears the manual angle.
- Without WebGL the original illustrated map supports pan and zoom, project links and the gallery previews. The full character viewers need WebGL.

## Explore

- Select Pánh Ú or the 3D Characters label. Pick a portrait, drag to turn it or choose an angle. Select **Open 3D** to load one full viewer. Return with **Back**. For more space, choose **Open separately**. Original viewer controls are in English.
- Tiểu Trư and Numi open concept notes until their challenge pages exist. The scrolls open the project index.
- Tap the gaiwan for help. Click the ship for a random portrait, the blossoms for petals, the incense burner for dusk, the seal to write a local note or the brushes to sketch. The eye at bottom right reveals action icons. Use the globe to switch languages. The scroll icon at top left opens the index. Hover over a project piece to see its name. Other controls have translated names for screen readers.
- Tab and Enter work on the miniatures. Escape closes a panel or cancels rearrangement.

## Arrange the map

Use the four arrows at bottom right. Drag a piece or tab to it and use the arrow keys. Hold Shift for larger steps. Leave room for names in all three languages and keep clear of the ship. Small landmarks hidden under a piece reappear when you move it. Use the check mark to save before switching orientations. The curved arrow restores the defaults for the current orientation. Select the check mark to keep them, or the X to cancel.

To set the public layout, arrange and save both orientations in the same browser at the same address. Use the editor’s download button. Copy the downloaded `layout.js` beside `index.html`, replacing the sample file. Test in a fresh browser profile or reset your local layout. Local preferences take priority over defaults. The layout file only contains coordinates linked to project IDs.

## Add a project

Edit the ATLAS array in `projects.js`. Append a comma and a record like this after adding the referenced files.

```js
{
  id: 'history',
  title: ['History', 'Lịch sử', '历史'],
  model: 3,
  angle: -0.24,
  at: [[46, 69], [55, 71]],
  url: 'projects/history/index.html'
}
```

Use a unique ID. Each pair in `at` gives the base center in percent of table width and depth measured from the back left corner. The first position is for wide screens, the second for portrait. The angle is a rotation around the vertical axis in radians. The index updates automatically. Once a challenge is ready, replace its `action` with a relative `url` and keep its ID.

The supplied `model` choices are 0 for Pánh Ú, 1 for Tiểu Trư, 2 for Numi with guitar and 3 for a spare golden character. The optional `image` path customizes the index and illustrated fallback. All pieces in the live scene use geometry.

## Change the scene

- `figurine.js` contains the illustrated meshes for Pánh Ú, Tiểu Trư and Numi. The decoder in `miniatures.js` expands 12-bit positions, octahedral normals, color runs and shared triangle edges when creating the scene.
- `miniatures.js` builds the desk, map, scenery, props and project pieces. Add a function like `token()` there and append it to `builders`. Use its index in `projects.js` and add the corresponding render to `media/`, for example `piece4.webp`. The reduced Pánh Ú mesh is in `figurine.js`.
- `world.js` renders the scene, projects positions to the screen and identifies the mesh under the pointer. Pánh Ú breathes, Tiểu Trư occasionally flicks its ears, Numi strums her guitar in short bursts, the ship rocks, white ripples drift and incense smoke curls upward. Panning, tilting, rotating and zooming advance the animations in the same frame as the camera. With the camera still, only the moving regions redraw, at up to 15 frames per second. The table pauses in open panels, hidden tabs, the placement editor and reduced motion mode. Below 84% zoom all project names disappear, leaving the folding screen, lanterns, bamboo and cushions in view. Pointer movement only updates the local icon or project plaque. The geometry and shadow buffers stay unchanged during hover.
- `table.js` handles the camera curve, gestures, map labels and placement editor. Adjust the start angle in home() and naturalPitch() together, or change the zoom and angle limits near naturalPitch(). `gallery.js` handles the project index, gallery, notes, sketchbook and full viewers. Keep styles in `table.css`.

## Character viewer files

Keep the entire `viewers/` folder together. Open any viewer HTML directly in that folder or use the gallery. All scripts, poses and audio are local. The three viewers share one copy of Three.js and the lossless decoder. Each pose restores the original GLB bytes, including its animation tracks and vertex colors.

Numi opens in Bonk. Other poses load on selection. Guitar and standing share the original audio. Only the current and previous Numi figures stay assembled. A first visit to a pose may briefly show a loading indicator, and returning to an older pose can require another read. Tiểu Trư opens sitting and loads standing on selection. The gallery sizes include the initial pose and shared files with an empty cache.

## Update a sculpture

To install a new self-contained viewer, replace its HTML file in `viewers/` and update its size and localized descriptions in `projects.js`. Remove `lazy: true` for a single-file replacement. Keep the shared scripts for the other characters. Supply refreshed transparent WebP portraits.

For a fourth character, append a record in the pieces array, with files numbered from 3-0 to 3-3 in front, three-quarter, side and rear order. The following example expects `viewers/friend.html` and the four portraits.

```js
{
  file: 'friend',
  names: ['Friend','Bạn nhỏ','小伙伴'],
  intro: ['Turn me around.','Xoay mình thử nhé.','转一转吧。'],
  mb: 8.2, views: [0,1,2,3], count: 4, shade: '#ffdf8b'
}
```

Keep the array order stable because the portrait file prefix is the index. Update the collection introduction in `table.js` when the count changes. For another language, update the names and language codes in `gallery.js`, interface text in `gallery.js` and `table.js`, and all localized content in `projects.js`.

## GitHub Pages

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in. Choose **File → New repository**. For a personal homepage, use your GitHub username followed by `.github.io` as the repository name. Leave README initialization unchecked.
2. Extract `My-desk.zip`. Copy everything inside it into the repository folder, including `.nojekyll`, `media/` and `viewers/`. Check that `index.html` sits directly at the top level. Include all files inside `viewers/poses/`. The largest individual file is about 11.52 MB.
3. Review the files, enter a summary and choose **Commit to main**. Choose **Publish repository**. For GitHub Free, clear **Keep this code private** before publishing. Everyone can download these files, including the models and audio. Review them before publishing.
4. On GitHub.com open the repository and select **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**. Allow up to ten minutes. Open **Visit site** and test all three viewers.
5. For updates, edit the files in that same repository folder, commit the changes and click **Push origin**. If you used the arrangement editor, replace `layout.js` with the exported copy first. Browser-only preferences stay local.

See [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).

## Hosting notes

Serve the extracted site as static files with `index.html` at its root. Keep relative paths intact, including the two font licenses in `media/`. Keep the shared scripts and pose files beside their viewers. Keep a working backup. This site only saves preferences, notes and sketches in the visitor’s browser. There is no server-side storage or account system.

All eight model payloads reconstruct byte for byte from the supplied viewers. The map art and miniatures are specific to this site. Nunito and Caveat are bundled under the SIL Open Font License.
