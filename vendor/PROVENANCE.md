# vendor/trumly.wasm

`trumly.wasm` is the trumly engine compiled for WebAssembly, so a pack is checked here by the same code the trumly command line uses.

- Source: `crates/wasm` in the [trumly-spec](https://github.com/trumly/trumly-spec) repository (Apache-2.0), built with `scripts/build-wasm.sh`.
- Built from trumly-spec commit: `1d07f72dda28b39f8c6e0383971a7f77ba4345cf`
- SHA-256: `3621cede041fe9d967cd14c2de53a7b5053cfd268689db8cf34f2ad96ebb4b86`

To verify: build trumly-spec at that commit and compare `shasum -a 256 dist/trumly.wasm`. `tests/vendor.test.mjs` fails if this file and the sha above disagree, so the record cannot drift silently.
