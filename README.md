# Saibai Corpus

## Overview

Saibai Corpus helps visitors explore Saibai family, language, place, and oral-history material.

- **Features:**
  - Explore oral histories, language, and family stories.
  - Browse recordings and place-based maps.
  - Follow family connections through genealogy views.
- **Limitations:** Includes sensitive materials about deceased people.

The site displays a sensitivity notice. It acknowledges Aboriginal and Torres Strait Islander peoples as Traditional Custodians and pays respect to the Koeybuway and Moegibuway peoples of Saibai Island.

## Configuration

### Lifecycle

The live [Saibai Corpus demo](https://kaimacann.netlify.app/saibai/) is hosted by Kai's Portfolio and sends `X-Robots-Tag: noindex, nofollow`. For a standalone deployment, connect Netlify with this repository as its base directory. [`netlify.toml`](netlify.toml) sets `pnpm run build`, publishes `dist/site`, and selects Node.js 22.19. Runtime secrets are not required.

Read [CONTENT-NOTICE.md](CONTENT-NOTICE.md) before reuse. The notice sets the sensitivity and rights context for the collection.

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

### Checks

| Command                | Checks                        |
| ---------------------- | ----------------------------- |
| `pnpm run hygiene`     | Changed and untracked files   |
| `pnpm run hygiene:all` | Full configured Hygiene scope |
| `pnpm run test`        | Project test suite            |
| `pnpm run build`       | Build output                  |

### Contributing

Open a pull request against `development` and review the results of [`repository-check.yml`](.github/workflows/repository-check.yml) before merging. Keep unrelated changes out of the pull request. Hygiene may apply safe fixes; review the diff before committing.

## Repo

### Structure

- `src/pages/`: site routes and corpus navigation.
- `src/components/`: corpus and genealogy views.
- `public/`: published site assets.
- `docs/`: project documentation.

### Documentation

Maintain project documentation alongside changes to the site and its handling of source material. Record consequential architecture decisions as concise, source-controlled shared context with rationale and implications. Keep sensitivity and reuse guidance accurate as permissions or collection handling changes.

## License

MIT covers software source authored for the site; it does not grant rights to corpus or third-party material. Read [`CONTENT-NOTICE.md`](CONTENT-NOTICE.md) before reuse and seek permission from relevant knowledge holders.
