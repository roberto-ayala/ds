# Changesets

Este proyecto usa [Changesets](https://github.com/changesets/changesets) para gestionar versiones y changelogs.

## Workflow

1. Hacer cambios en el código
2. Crear un changeset: `pnpm changeset`
3. Seleccionar packages afectados y tipo de cambio (major, minor, patch)
4. Commit el changeset junto con tus cambios
5. Al hacer merge a main, los changesets se acumulan
6. Cuando estés listo para release: `pnpm version-packages`
7. Publish: `pnpm release`
