# AlKabeer source layout

This change separates the hand-written feature scripts from the shipped HTML without changing behavior. The published `index.html` stays byte-identical. GitHub Pages continues to serve it directly, without a build service or paid dependency.

## Edit and build

1. Edit the relevant source file below.
2. Run `python3 build-source.py` from the repository root.
3. Run `python3 build-source.py --check`.
4. Test the affected behavior and review the generated `index.html` diff.
5. Commit both source and generated output. Open a PR and review before merging.

`source-manifest.json` fixes the script order. `app-template.html` contains the static shell, shared API bridge, styles, and the existing compiled application bundle. The `expected_sha256` field records the baseline for this extraction, not a hash that automatically changes when editing features.

| File | Responsibility |
| --- | --- |
| akmask.js | User-facing engine-name masking |
| aklang.js | Arabic/English interface text |
| aktools.js | Exports, downloads, local reminders |
| aksite.js | Site generation and confirmed GitHub Pages publishing |
| akdev.js | Small public-project edits, review and confirmed draft PR |
| akheroname.js | Empty-chat brand title |
| akcalm.js | Chat display and fallback behavior |
| ak-plus.js | Attachment and quick-action menu |

## Limits

This is a source extraction, not a rewrite of the compiled React application. The large compiled bundle is still in `app-template.html`; its original TypeScript source cannot be recovered faithfully by formatting minified JavaScript. Existing global API bridge behavior also stays there unchanged. Small feature files are easier to review and edit, but the developer tool's three-file and 20,000-character limits still apply. It does not run code, test arbitrary repositories, or merge its own PRs.

No dependency installation, network access, secrets, billing, or external build service is needed to reproduce the generated page.
