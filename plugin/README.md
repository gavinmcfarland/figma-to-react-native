# Notes on Migrating to Plugma

I had a go a migrating this repo to Plugma. It was useful to see if there was any potential issues.

## Core Changes

Below is a quick run down of some of the changes I had to change:

- Settings for plugin are managed at the root of the project in a file called `manifest.json`. Another manifest is created that must be imported to use the plugin in Figma at `dist/manifest.json`.
- All built files are in `dist/` this can be changed by adding the `--output` flag to plugma cli.
- In the manifest the `main` and `ui` fields point to the entry points for the applications.
  - `main`: "src/main.ts",
  - `ui`: "src/interface/figma/lib/render.tsx"
- The entry point for the UI (render.tsx) has been ammended slightly to work with Vite.
- A `vite.config.ts` file was created to support vite

Some files are now unused which can be removed like `build-figma-plugin.ui.js` etc.

## Running Plugma

To run plugma do the following (from inside this package)

1. Start developing

```bash
pnpm dev
# or
pnpm build --watch
```

2. Import the plugin into Figma from `dist/manifest.json`.

3. Before publishing run `pnpm build`

## Some Gotchas

It's not completely error free and there is likely to be areas that I've missed or are probably not working correctly. Particularly I haven't fixed the window size and resizing.

### @create-figma-plugin/utilities

Some notes about this library.

- I had to use `figma.showUI()` instead of CFPs `showUI()` helper. I need to investigate a little more why this didn't work.
- `emit` and `on` although the messaging is working, it throws an error to say certain event handlers can't be found. I think this is an issue with hot reloading happening because of Vite and the way CFP has implemented its message handler. The issue doesn't happen in build.

If you still wanted to use `emit` and `on` you could develop using `pnpm build --watch` which is what other plugin tools use and relies on Figma for checking files for changes to reload the plugin.

## Final Thoughts

This was just an example for me to test to see what challenges plugin creators might face if migrating to Plugma. Don't feel like there is any pressure to use this `repo` or to use Plugma. It's been useful for me to see some of the issues related to using in combination with CFPs utilities, it's likely only an issue with these two things as running plugma with the `dev` command does special things to the UI to support more developer tools like hot reloading and browser previews.

Equally, if you do decide to migrate or you just want to run this repo to see what it's like feel free to use it.
