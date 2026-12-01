# Código-fonte do Design System (estado em 21/11/2026)

- dsweb/ : motor (src/ds-engine.js), CSS (src/base.css), catálogo e páginas (src/*.py), testes (test_engine.js), dist/ (gerado)
- showcase/ : build.js gera a galeria com um tema por marca (usa dsweb/dist/ds-assets.json); fonts/ = woff2 OFL (Archivo, Bricolage Grotesque, Nunito Sans, Public Sans, Figtree, Red Hat Display, Source Serif 4, Source Sans 3, Bebas Neue)

Construir e testar:   cd dsweb && python3 build_web.py && node test_engine.js   (esperado: TUDO OK)
Galeria de modelos:   ajuste os caminhos no topo de showcase/build.js (hoje apontam para /home/claude/dsweb e /home/claude/showcase), rode node build.js, sirva showcase/out
Veja HANDOFF-design-system.md para contexto, decisões e próximos passos.
