# Website das 11.ªs Conferências P3DT (Maia, 2027): organização da pasta

| Pasta | O que contém |
|---|---|
| `site/` | Código do website (React + Vite). É a única pasta necessária para desenvolver e gerar o site. Instruções em `site/README.md`; pendências em `site/docs/PENDENCIAS.md`. |
| `deploy-netlify/` | Cópia do site gerado (`site/dist`), pronta a carregar no Netlify. **Desatualizada:** é de 21/12/2026. Gerar de novo antes de publicar (`npm run build` em `site/` e copiar `dist/`). |
| `material-recebido/` | Ficheiros enviados pela organização, tal como chegaram. |
| `material-recebido/textos/` | Programa (V4), histórico das edições e «Texto para pagina web». |
| `material-recebido/imagens/` | Cartaz oficial e fotografia do Fórum da Maia. |
| `material-recebido/fotografias/` | Fotografias de oradores e da Comissão Organizadora (zips e ficheiros soltos). |
| `originais-imagens/` | Originais das imagens usadas no site, antes de recortadas e otimizadas. |
| `originais-imagens/fotografias-oradores/` | Fotografias de oradores cedidas pela organização. |
| `originais-imagens/fotografias-comissao-organizadora/` | Fotografias da Comissão Organizadora. |
| `originais-imagens/ilustracoes/`, `originais-imagens/logos/` | Ilustrações e logótipos originais substituídos por versões otimizadas. Inclui `edificios-torre-lidador.png` (prédios do lado esquerdo do cartaz, sem fundo, em resolução total), a versão espelhada `edificios-torre-lidador-espelho.png` (usada na capa) e o script que o gera a partir do cartaz; e `predios-coluna-direita.png` (prédios da antiga ilustração da capa, sem fundo, para o 3.º cartão dos subtemas) com o respetivo script; e `predios-topo-jardim.png` (os prédios e o jardim suspenso que ficavam por cima desses, sem fundo, para o bilhete da 11.ª edição na página Sobre) com o respetivo script; e, extraídos de novo do cartaz original (`material-recebido/imagens/2027_P3DT-cartaz.jpg`) para o mesmo bilhete, `predios-coluna-direita-completo.png` (os prédios coloridos com o ciclista e o peão), `carruagem-completa.png` (a carruagem com a frente) e `carruagem-longa.png` (a mesma, alongada), cada um com o seu script; e quatro árvores do mesmo cartaz, isoladas e sem fundo (`arvore-laranja.png` — com o lado esquerdo, tapado no cartaz, completado por espelho —, `arvore-redonda.png`, `arvore-clara.png`, `arvore-pequena.png` e `arvore-castanha.png`, não usada; script `arvores-extracao.py`). |
| `versoes-anteriores/` | Cópias de segurança de versões substituídas, para poder reverter. |
| `versoes-anteriores/sobre-2026-12-22/` | Página Sobre antes do novo grafismo de «O que são as P3DT?». Para reverter, copiar para `site/src/pages/About.tsx`. |
| `versoes-anteriores/fotografias-circulares-2026-12-22/` | Fotografias redondas antes do reenquadramento. Para reverter, copiar para `site/public/img/speakers/` e `site/public/img/committee/`. |
| `versoes-anteriores/fotografias-oradores-2026-12-22/` | Fotografias de oradores substituídas pelas da organização. |
| `capturas/` | Capturas de ecrã das várias fases de trabalho (antes e depois), só para consulta. |

As imagens que o site usa estão em `site/public/img/`: `speakers/` (oradores), `committee/` (comissão), `illustration/`, `logos/`, `poster/` e `venue/`.
