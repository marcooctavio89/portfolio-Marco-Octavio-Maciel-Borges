# Portfolio — Marco Octavio Maciel Borges

Portfolio personal: administración de sistemas, redes y ciberseguridad defensiva. Barcelona.

**→ [marcooctavio89.github.io/portfolio-Marco-Octavio-Maciel-Borges](https://marcooctavio89.github.io/portfolio-Marco-Octavio-Maciel-Borges/)**

![Vista previa del portfolio](docs/preview.png)

## Qué incluye

- **Habilidades** por áreas (sistemas y redes, ciberseguridad, SIEM, desarrollo) con nivel y ámbito de uso.
- **Proyectos y laboratorios**: auditoría de `auth.log`, análisis de tráfico con Wireshark sobre Metasploitable, Active Directory + Samba AD, SIEM con la pila ELK y automatización/bastionado con `systemd` (con 6 capturas reales).
- **Terminal interactiva**: `help`, `whoami`, `skills`, `projects`, `languages`, `contact`, `github`, `cv`, `clear`. Historial con ↑ / ↓. Alimentada desde `src/data.ts`.
- **Trayectoria**: prácticas en Fundació Pere Tarrés, CFGS ASIX (Digitech) y CFGM SMR (Salesians Sarrià).
- **Contacto** con copia del correo y formulario que abre tu cliente de correo.

## Stack

[Astro](https://astro.build) · CSS propio (sin plantilla) · IBM Plex Sans / Mono · GitHub Pages.
Sin frameworks de cliente: el único JavaScript es el de la terminal, el menú móvil y el formulario.

## Estructura

```
src/
├── data.ts              # Única fuente de datos (secciones y terminal)
├── layouts/Layout.astro # <head>, SEO, Open Graph, JSON-LD y fuentes
├── components/          # Una sección por componente
└── styles/global.css    # Sistema visual completo (WCAG AA)
public/                  # Foto, CV en PDF, favicon propio e imagen OG
```

Para cambiar contenido basta con editar `src/data.ts`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321/portfolio-Marco-Octavio-Maciel-Borges/
npm run build
npm run deploy   # publica dist/ en la rama gh-pages
```

---

[GitHub](https://github.com/marcooctavio89) · [LinkedIn](https://www.linkedin.com/in/marco-octavio-maciel-borges-24aa082b4) · [marcooctavio89@gmail.com](mailto:marcooctavio89@gmail.com)
