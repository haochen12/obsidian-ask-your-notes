# NoteMind identity

The mark combines the initial N, a chat bubble and a four-point spark.
The same three paths work in the Obsidian toolbar and the project avatar.

| File | Use |
| --- | --- |
| `logo-mark.svg` | Vector master, transparent, monochrome `currentColor`, 100 × 100 |
| `logo.svg` / `logo.png` | Primary project icon, violet tile, 512 × 512 |
| `logo-dark.svg` / `logo-dark.png` | Dark-background project icon, 512 × 512 |
| `screenshot.png` / `screenshot-dark.png` | English preview in light and dark themes, 2080 × 1380 |
| `screenshot-zh.png` / `screenshot-zh-dark.png` | Chinese preview in light and dark themes, 2080 × 1380 |

The plugin bundles the monochrome master through `src/brand.ts` and registers it
with Obsidian's icon API. Ribbon and tab icons inherit the host icon color; the
chat header and empty state use Obsidian's `--text-accent`. No brand palette is
imposed on the plugin interface.

Each README selects its light or dark assets through `<picture>`. The screenshots
show NoteMind 1.4.2 in Obsidian 1.16.2. They use two fictional field notes and
a scripted reply in a separate demo vault. All assets are covered by the
repository's MIT license.

Run `npm run build:brand` after changing the master to regenerate both branded
SVG exports. PNGs are 512 × 512 Chromium canvas exports of those SVGs; refresh
them when the vector geometry changes.
