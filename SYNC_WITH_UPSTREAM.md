# Pulling changes from the original repo into the fork

Remotes:

- `upstream`: the original repo (`awcodes/filament-tiptap-editor`)
- `origin`: this fork (`ruig1992/filament-tiptap-editor`)

Custom work lives on the `dev-custom` branch. Changes are merged from the original repo's `3.x` branch.

## 1. Commit local work first

Start the merge from a clean working tree:

```bash
git status
git add <changed files>
git commit -m "<message>"
```

## 2. Fetch and merge the original repo's changes

```bash
git fetch upstream
git log --oneline dev-custom..upstream/3.x   # preview what's new
git merge upstream/3.x
```

## 3. Resolve conflicts

Expect a conflict in the built file `resources/dist/filament-tiptap-editor.js`. Don't edit it by hand. Take either side and rebuild:

```bash
git checkout --theirs resources/dist/filament-tiptap-editor.js
nvm use
npm ci && npm run build:scripts && npm run build:styles
git add .
```

If `resources/dist/filament-tiptap-editor.css` conflicts, handle it the same way with `npm run build:styles`.

Resolve source files (`src/`, `resources/js/`) normally, then finish the merge:

```bash
git commit
```

## 4. Push to the fork and tag a new version

Check the version the project currently pins in its `composer.json` (for example `3.5.18.1`) and tag the next one:

```bash
git push origin dev-custom
git tag 3.5.18.2 && git push origin 3.5.18.2
```

## 5. Update the project that uses this fork

Set the new version for `awcodes/filament-tiptap-editor` in the project's `composer.json`, then run in the project:

```bash
vendor/bin/sail composer update awcodes/filament-tiptap-editor
vendor/bin/sail artisan filament:assets
```

Commit the updated `composer.json`, `composer.lock` and the published assets in `public/js/awcodes/tiptap-editor/`.
