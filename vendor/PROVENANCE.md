# vendor/trumly.wasm

`trumly.wasm` is the trumly engine compiled for WebAssembly, so a pack is checked here by the same code the trumly command line uses.

- Source: `crates/wasm` in the [trumly-spec](https://github.com/trumly/trumly-spec) repository (Apache-2.0), built with `scripts/build-wasm.sh`.
- Built from trumly-spec commit: `16a3c1d32c850b4e092aea232cf7178f698e6c5d`
- SHA-256: `60a7b00a1ee348195f07c7339fa16d8d6e76311870f88fd4e597a4b3220392e8`

To verify: build trumly-spec at that commit and compare `shasum -a 256 dist/trumly.wasm`. `tests/vendor.test.mjs` fails if this file and the sha above disagree, so the record cannot drift silently.
