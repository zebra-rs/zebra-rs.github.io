# github.md

repo: zebra-rs/zebra-rs
branch: main
path: book/src

## Last sync

date: 2027-01-01T03:37:59Z
commit: ea72058b4204

### Updated in this project

- Rebuilt `book/docs-data.js` (the data file `docs.html` loads) from a local checkout of the repo's `book/src`.
- 163 files (was 161). New: BGP Route Redistribution, IS-IS Authentication. 48 existing chapters changed. Version pill bumped to v26.12.5.
- Re-synced `protocols.html` (`RFC_AREAS` in `assets/rfcs.jsx`, word for word from the appendix): 158 entries (was 155); added RFC 5396, RFC 9135, RFC 10039.
- `install.html` was not re-synced; its source chapter changed.

## Screen map

| Screen | Built from |
| --- | --- |
| docs.html | `book/src/*.md` (all 145 chapters, via `book/docs-data.js`); sidebar order from `book/src/SUMMARY.md` |
| protocols.html | `book/src/appendix-b-supported-rfcs.md` (mirrored word for word into `RFC_AREAS` of `assets/rfcs.jsx`, one tab per `##` section) |
| install.html | `book/src/ch-00-06-install.md`, `book/src/ch-00-07-building.md` |
| evpn.html | `docs/blog/evpn-e-line-e-lan-e-tree.md` (via `assets/evpn-md.js`), `docs/blog/images/evpn-services-architecture.svg`, `playset/images/BgpEvpnServices.svg` |
| playset.html | repo `playset/` READMEs + `playset/images/*.png` |
| index.html | hand-authored landing page (version pill tracks the latest release tag) |

## Notes

- The EVPN diagrams (`assets/evpn-services-architecture.svg`, `assets/playset-BgpEvpnServices.svg`) lose their inline `<style>` block on import, which renders every shape black. After re-importing them, restore the class styles from the repo source.

- `docs.html` renders the Markdown source into this site's own theme; the repo's
  pre-rendered mdBook HTML under `book/book/` is intentionally not used.
- Sync procedure: `github_copy_files` with `path_prefix: book/src` lands files at
  the PROJECT ROOT (prefix stripped). Build `book/docs-data.js` from those root
  `.md` files in chunks of ~25 (a single pass over all of them times out), combine
  the chunks, then delete the root `.md` files and chunk files. Exclude `github.md`
  from that sweep.

## Sync history

- 2026-12-21T23:48:51Z — commit 916c1d18ea3b — 161 files (was 159); added BGP SNMP, monitor; protocols.html re-synced (155 entries, STAMP tab added).

- 2026-12-09T10:32:26Z — commit ba07f83f0e11 — 159 files (was 152); added BGP BMP, BGP RPKI, IS-IS over GRE, VPP data plane.

- 2026-12-07T02:10:49Z — commit aa4ff91b3de6 — 152 files (was 149); added DHCP Client, BGP update-source, IS-IS Metric Style.

- 2026-10-18T19:34:26Z — 149 chapters (was 145); added BGP bestpath MED, EVPN single-active, EVPN dup-addr, EVPN E-Tree, BGP/IS-IS/OSPF/OSPFv3/policy show chapters, RIB.

- 2026-09-25T03:25:10Z — commit 79feacc05663 — 145 chapters, content refresh.

- 2026-08-29T04:44:36Z — commit 6bb78777e103 — 145 chapters; OTC chapter renamed to otc-local-role.

- 2026-08-28T22:22:48Z — commit d914c06804ec — 145 chapters; added BGP OTC/Role, BGP Route Server; protocols.html gained RFC 9234, 7947, 9666, 9667.

- 2026-08-27T16:02:55Z — commit 572bd2fc3f2e — 143 chapters; added IS-IS Area Proxy.

- 2026-08-19T23:48:18Z — commit 9a291ce45aa1 — 142 chapters; added IS-IS Flexible Algorithm.

- 2026-08-19T04:19:09Z — commit 920e56fe6349 — 141 chapters; added IS-IS hello padding, topology viewer, FlexAlgo AI demo.
- 2026-08-11T14:07:03Z — commit e1796765d096 — 138 chapters refreshed.
- 2026-08-07T16:55:00Z — commit 7a73d869d267 — 138 chapters; latest BGP MUP revisions.
- 2026-08-07T14:19:09Z — commit 47b3138b6302 — 138 chapters refreshed.
- 2026-08-01T18:58:00Z — commit ef3ec26d9b63 — 138 chapters; added VLAN config, multi-address, BGP EVPN over SRv6, IS-IS tracing.
- 2026-07-29T15:43:00Z — commit 2e06d7ba7d1d — 134 chapters refreshed.
- 2026-07-26T02:22:01Z — commit 86b081a3672b — 133 chapters refreshed.
