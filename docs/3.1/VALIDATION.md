# Validação da beta 3.1.0-beta.1

Base 3.0.5 em 5338f79 e candidato 99511fa. Windows, Node 24, builds de staging com OAuth vazio. Os tempos são observações locais em ms, no sentido estável → beta. Não são garantias nem intervalos de confiança.

## Motor e histórico

Dois percursos diários, uma carga a cada três dias, três famílias de sinais a 1 Hz, ZIPs de até 30 dias. Um ano de teste representa 365 dias. Até 16,44 milhões de linhas de origem. Primeira leitura de um Blob v8 já indexado, seguida de exportação e três reaberturas do mesmo conteúdo em memória. A coluna de reabertura indica a mediana. RSS é uma amostra do processo após o ensaio, incluindo o runtime, não um pico nem memória do separador.

| Dias | MiB | Primeira leitura | Reabertura | RSS MiB |
|---:|---:|---:|---:|---:|
|365|14,03|658 → 466|352 → 280|155 → 152|
|730|27,91|784 → 527|720 → 581|317 → 323|
|1095|41,85|1162 → 799|1070 → 869|403 → 397|
|1825|69,85|1752 → 1778|1915 → 1559|458 → 451|

Os hashes de séries diárias, viagens e cargas coincidiram nos quatro pares. No ensaio de reconstrução, removemos a revisão de intervalos de um índice sintético de 30 dias. As medianas de três aberturas foram 1078 → 1032 ms com reconstrução confirmada e 1500 km em todas as execuções. Mantém-se a leitura única de cada bloco mensal na migração ensaiada. O método sobrepõe verificação de payload e descompressão do índice até 8 MiB comprimidos no mês. O Worker continua a verificar ambos. Não há migração de formato.

## Chromium

Mediana de três execuções alternadas em perfis temporários, com ficheiro local e build intercetada localmente, sem internet. Início na seleção do ficheiro após arranque do motor. Resumo e primeiro SVG são tempos acumulados até à visibilidade. Filtro mede 30 dias → Tudo até ao novo total e dois frames. Página mede o clique em Viagens até à lista, sem esperar por todos os detalhes.

| Dias | Resumo | Primeiro gráfico | Filtro | Página |
|---:|---:|---:|---:|---:|
|365|1061 → 1103|1087 → 1214|163 → 187|84 → 81|
|730|1509 → 1517|1540 → 1587|161 → 199|85 → 91|
|1095|2135 → 2065|2140 → 2111|177 → 188|91 → 97|
|1825|2957 → 2981|2998 → 3040|185 → 180|100 → 96|

O objetivo de dois segundos até ao gráfico foi atingido nos dois volumes menores. A reabertura no motor melhorou em todos, mas o tempo de interface varia e houve ligeiras regressões, sobretudo no primeiro gráfico de um ano e no filtro de dois anos. Não se alterou a profundidade dos gráficos nem a integridade para atingir o objetivo.

## Regressões e limites

- Suite de web/package.json, incluindo test-motion, importação, energia, GPX, XOS, custos, identidade, integridade, recuperação, cache, ZIP e Drive simulado. Suite Simple e quatro testes Python. Build com prepare-staging e verificação de ausência de cliente OAuth.
- check-motion.mjs com 730 dias sintéticos nos três motores de Playwright em Windows. Simples 360 × 800 PT claro métrico com movimento reduzido e Avançado 1366 × 900 EN escuro imperial. Navegação, teclas, reprodução, seleção, imagem, ligação ao detalhe, ocultar história, novidades e separação da preferência de produção. Três tamanhos de imagem verificados no Chromium. Os testes de modelos incluem G6 e rejeição de mistura com G9.
- check-phase-a-browser.mjs com XPENG_ONLY_UPGRADE=1 e XPENG_STABLE_DIST apontado à 3.0.5 compilada como staging. Atualização e regresso no mesmo contexto local, bytes da cópia ativa, lembrete, cache e importação incremental com confirmação do veículo sintético.
- Sem conta Google real, sem teste em iPhone ou Android físico, Safari real ou leitor de ecrã. WebKit automatizado em Windows não comprova persistência em Safari. Não se fez uma certificação de todas as permutações de filtros, idiomas e modelos.

## Auditorias anteriores

Ver [backlog visual](../design/BACKLOG_3.1.md) e [revisão RC3](../audit/RC3_READINESS.md). RC2 corrigiu indicadores e RC8 distinguiu imobilidade e lacunas, com datas e valores em falta no tooltip. A beta trata 05–09 com datas compactas, custos em falta, ressalvas de métricas, tabela adaptativa e acesso ao detalhe. Mantém a cobertura existente de 10. Em 11–16 identifica escalas mistas, confiança e SOC, distribui métricas no monitor, corrige parte das unidades e plurais, reduz o erro duplicado e distingue ações e limiares. A revisão editorial de toda a terminologia, a composição de depreciação e o objetivo de quatro valores sempre acima da dobra não estão concluídos. P2-01 técnico tratado, P2-03 corrigido na RC3, P3-01 atualizado. P2-02 continua parcial. Os hashes protegem os blocos e validamos o tamanho descomprimido do índice, mas o manifesto v8 não tem autenticação global e a memória disponível varia por dispositivo.

## 3.1.0-beta.3 · Verificação dirigida

Código 5358839. As medições de desempenho acima referem-se à primeira beta. Na beta 3, test-motion.mjs verifica a seleção da mesma data em anos anteriores, 29 de fevereiro, energia zero, marcos, dados vazios, lacunas e meses homólogos. check-motion.mjs passou em Chromium, Firefox e WebKit, nos dois perfis de ecrã, com 730 dias sintéticos e relógio de teste em 15/06/2026. A primeira memória correspondeu a 15/06/2025 e a segunda a 15/06/2024. Verificados o painel de conquistas, a navegação no histórico integral, o download, a comparação homóloga e a persistência de preferências isoladas. A revisão geral de pré-lançamento aguarda a aprovação desta beta.

## 3.1.0-rc.1 · 16/12/2026

- Exemplo sintético verificado em test-motion.mjs. Em 1 450 km a 7 L/100 km e 1,80 €/L, o combustível custa 182,70 €. Os 580 kWh da rede a 0,20 € custam 116 € para 522 kWh entregues. A condução consumiu 261 kWh líquidos, equivalentes a 58 €. Diferença de 124,70 €. Testados custo adicional, gratuito, preços ausentes, energia incompleta e moedas misturadas.
- As 11 moedas foram gravadas em tarifas e despesas, reabertas, editadas e novamente exportadas em .xpeng. Teste adicional em Chromium a 360 px com THB, sem preço em euros pré-preenchido. A 38 THB/L obtivemos 97 090,00 menos 28 116,36, ou 68 973,64 THB.
- O motor arquivado de cc2e6fb gerou um histórico sintético com quatro ZIP, quatro GPX, XOS e tarifa USD. Após importar e regravar no candidato, foram comparados os metadados de importações, GPS, arquivo e propriedade. check-zip-cleanup.mjs com cliente fictício e rede intercetada confirmou a passagem de seis para quatro ZIP sem transferências.
- Passaram os testes web, modo simples, quatro testes Python e check-motion em Chromium, Firefox e WebKit com 730 dias, 360×800 e 1366×900, PT/EN, claro/escuro, métrico/imperial. Inclui edição de combustível, navegação e PNG. Sem teste numa conta Google real ou dispositivo físico.
