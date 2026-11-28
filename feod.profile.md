---
feod-profile: 1
---

# FEOD profile

> Overrides the defaults of the feod skill. To change it, run the skill's init flow again.

| Parameter                           | Value                                   |
| ----------------------------------- | --------------------------------------- |
| modification                        | base                                    |
| multiapp                            | no                                      |
| framework                           | sveltekit                               |
| srcRoot / alias                     | src / $lib                              |
| layers                              | routes, pages, modules, common, globals |
| pages                               | keep                                    |
| modulePages                         | yes                                     |
| fileBasedRouting                    | yes                                     |
| privatePageModules (`pages/_name/`) | allow                                   |
| common.allowIndex                   | false                                   |
| modules.allowDeepImports            | false                                   |
| singleFileModules                   | no                                      |
| transitModules                      | none                                    |
| uiKit                               | separate module                         |
| layouts                             | app only                                |
| ioc                                 | required for cross-module links         |
| ddd                                 | no                                      |
| lint                                | eslint (wired: later)                   |

## Project notes

- SvelteKit: `src/routes` is the app layer (router, layouts, HTTP adapters), not the pages layer.
- FEOD layers live under `src/lib`: `pages`, `modules`, `common`, `globals`.
- Alias `$lib` maps to `src/lib` and is fixed by SvelteKit.
- Two build targets share the same modules: `develop` uses adapter-node with a BFF (`/api/*`), `spa` uses adapter-static and calls the backend directly. Transport selection belongs to app integrations.
- Generated Paraglide code (`src/lib/paraglide`) is infrastructure and is excluded from the layer inventory.
- Tests stay colocated with the module/page they cover.
