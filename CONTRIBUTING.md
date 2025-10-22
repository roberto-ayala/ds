# Contributing

¡Gracias por tu interés en contribuir al proyecto!

## Setup de Desarrollo

1. Fork el repositorio
2. Clone tu fork: `git clone <your-fork-url>`
3. Instala dependencias: `pnpm install`
4. Crea una branch: `git checkout -b feature/my-feature`

## Workflow

1. Haz tus cambios
2. Asegúrate de que los tests pasen: `pnpm test`
3. Verifica el lint: `pnpm lint`
4. Crea un changeset: `pnpm changeset`
5. Commit tus cambios con un mensaje descriptivo
6. Push a tu fork
7. Abre un Pull Request

## Código

- **TypeScript**: Todo el código debe estar tipado
- **Tests**: Añade tests para nuevas features
- **Accessibility**: Todos los componentes deben ser accesibles (WCAG 2.1 AA)
- **Docs**: Documenta nuevos componentes en Astro

## Commits

Usa conventional commits:
- `feat: add new component`
- `fix: resolve button styling issue`
- `docs: update installation guide`
- `chore: update dependencies`

## Pull Requests

- Describe claramente qué cambia tu PR
- Referencia issues relacionados
- Incluye screenshots si hay cambios visuales
- Asegúrate de que CI pase
