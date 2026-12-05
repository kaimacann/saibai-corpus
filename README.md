# Saibai Corpus

## Overview
Saibai Corpus helps visitors explore Saibai family, language, place, and oral-history material.

- **Features:** Stories, recordings, maps, and family connections.
- **Limitations:** Includes sensitive materials about deceased people.

The site brings together several ways to explore the corpus:

The site displays a sensitivity notice. It acknowledges Aboriginal and Torres Strait Islander peoples as Traditional Custodians and pays respect to the Koeybuway and Moegibuway peoples of Saibai Island.

## Configuration
### Lifecycle
The live [Saibai Corpus demo](https://kaimacann.netlify.app/saibai/) is hosted by Kai's Portfolio and sends `X-Robots-Tag: noindex, nofollow`. For a standalone deployment, connect Netlify with this repository as its base directory. [`netlify.toml`](netlify.toml) sets `pnpm run build`, publishes `dist/site`, and selects Node.js 22.19. Runtime secrets are not required.

- [Content notice](CONTENT-NOTICE.md)
- [Astro configuration](config/astro.config.mjs)
- [MIT software license](LICENSE)

### Installation
Use Node.js 22.19 or later and pnpm 10.30.3.

```sh
pnpm install --frozen-lockfile
```

The production build is written to `dist/site/`.

## Development

### Local servers

Start the site and open it in your browser:

```sh
pnpm run dev
```

The local server uses port `3030`.

### Contributing
#### Repository contents
`src/pages/` defines the site, `src/components/` contains corpus and genealogy views, and `public/` holds published assets. The sensitivity notice and content terms are documented in `CONTENT-NOTICE.md`.

#### Hygiene
Open a pull request against `development` and review the results of [`repository-check.yml`](.github/workflows/repository-check.yml) before merging. Keep unrelated changes out of the pull request.

Hygiene may apply safe fixes; review the diff before committing.

### Checks
| Command | Checks |
| --- | --- |
| `pnpm run hygiene` | Changed and untracked files |
| `pnpm run hygiene:all` | Full configured Hygiene scope |
| `pnpm run test` | Project test suite |
| `pnpm run build` | Build output |

## License
MIT covers software source authored for the site; it does not grant rights to corpus or third-party material. Read [`CONTENT-NOTICE.md`](CONTENT-NOTICE.md) before reuse and seek permission from relevant knowledge holders.
