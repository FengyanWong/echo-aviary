# Echo Aviary

Remember an expanding birdsong in a woodland choir. A robin, blue tit, goldfinch, jay and wren each sing a different note. Watch the highlights to play without sound.

## Play

Open [dist/index.html](dist/index.html) in a modern browser. The game runs offline. No installation or network connection is required.

- Choose **Start chorus**, listen to the calls and repeat them in order by tapping the birds or pressing **1** through **5**. Timing is up to you.
- Each of the eight rounds adds one call, from three notes to ten. Miss a note and you can retry the current round. Replay the song or choose **Slow tempo** to practise.
- **New song** starts a fresh chorus. **Daily** uses the UTC date so everyone plays the same song. **Free play** turns the birds into a little instrument.
- If browser storage is available, you can resume from your current round. The regular and daily scores are independent.

The forest and birds are drawn in SVG. Web Audio synthesises the calls with two harmonics and a pitch curve for each bird. [DM Sans](dist/assets/dm-sans-license.txt) and [Fraunces](dist/assets/fraunces-license.txt) are included under the SIL Open Font License.

## Tests

Run `node verify.cjs` with Node.js 18 or later. The tests play through 16,000 rounds across 2,000 seeds, including incorrect inputs, retries and replays, and verify deterministic daily songs.

Part of [Pocket Arcade](https://github.com/FengyanWong/pocket-arcade). [Browse the GitHub topic](https://github.com/topics/fengyanwong-arcade).
