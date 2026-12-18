# XPENG Analytics 3.1.0-beta.1 · staging

15 dezembro 2026. Branch codex/3.1-driving-story no checkout technical-audit. Produção confirmada por git ls-remote 5338f7908e91da98e60f76270de41e6f1f2b3123 (3.0.5). Staging 7a49d2c RC8 é antecessor. Nenhuma branch 3.1 encontrada. Alterações locais antigas em xpeng-local-insights preservadas.

1. Base sincronizada localmente, workflow de staging restaurado da RC8 (Drive vazio, CSP, storageKey). Ver docs/STAGING.md. Publicar apenas no repositório de staging após validação.
2. Em curso — medir reabertura e reconstrução com cópias isoladas em tmp/story31 e sintéticos de 365/730/1095/1825 dias. Manter verificação de todos os blocos.
3. Rever o backlog 05–16 em docs/design/BACKLOG_3.1.md nos dois modos. RC2 já corrigiu unidades e sentido, RC8 distingue dias estacionários. Auditoria técnica em docs/audit, P0 e P1 tratados na série RC3–8 e 3.0.x com limites de WebKit e OAuth real. P2 de erro ZIP, integridade e token e P3 de validação a conferir.
4–6. Motor derivado do snapshot local sem migração, descobertas, recordes, retrospetivas, qualidade e novidades. Usar controlos comuns e uma entrada no resumo.
7–8. Suites existentes, novas provas sintéticas e galeria, comparação, notas, publicação e confirmação online. Produção excluída.

Próxima ação — comparar custos de leitura e hashes na 3.0.5. Não versionar tmp nem dados privados.

## Desempenho
Base 42f3133. Leitura concorrente do índice e validação SHA do payload no Worker até 8 MiB/mês, sequencial acima. Valida tamanho declarado do índice. Formato v8 inalterado. Medianas Node 24 (3 repetições, ms) 352→280, 720→581, 1070→869, 1915→1559. Hash de daily, journeys e charges idêntico em cada par. V4 privado local isolado, sem publicação. V2 exige runtime legado, fora do benchmark nativo. Scripts e logs em tmp/story31. P2-03 técnico resolvido na RC3, P2-02 continua sem hash global do manifesto, P3-01 script antigo. Próximo passo — interface, motor e testes.

## Motor de histórias
8543ec0 concluiu processamento. Índice local, recordes, resumos, comparação, poupança opcional e modelo de cartões em motion.js e motion-story.js. test-motion.mjs passou com fevereiro bissexto, lacunas, imobilidade, preço zero, energia ausente, anomalias e unidades. Próxima ação — ligar a apresentação e a exportação aos dois modos.

## Integração 16/12
Motor 1ed2f64. Ligação ao dashboard e matriz atualizada. UI de ano, mês, recordes, qualidade e novidades. Chromium 360/1366, Firefox e WebKit passaram o percurso sintético base. Correções de seletor PT, tipografia, ZIP, cobertura, curva e A/B. Adiada a preparação do índice de descobertas até o browser estar disponível. Ensaios de atualização locais 3.0.5 → beta → 3.0.5 passaram, incluindo SHA da cópia ativa, lembrete e importação incremental deduplicada. Corrigido P3-01 e tratamento do diálogo de identidade nos testes sintéticos. Suites JS e quatro Python passaram na primeira ronda. O Firefox precisou de execução fora da sandbox. Próxima ação — confirmar build final, galeria, limites e publicação no staging.

## Candidato
99511fa inclui a UI. Testes finais passaram em Chromium, Firefox e WebKit, suite web, Simple, Python, atualização e build restrita. Galeria e resultados em GALLERY.md, VALIDATION.md e RELEASE.md. Limitações aí identificadas. Sem análise de utilização instalada. Próxima ação — verificar a árvore pública, publicar o HEAD por avanço direto de staging/main desde 7a49d2c e confirmar Quality, Pages e a versão online. Usar git log para o commit de documentação.

## Entrega verificada · 16 dezembro 2026

Fases 1–8 concluídas para a beta. O commit ad89beb3a905a5773c1e3ed85674920cc059acbf foi publicado apenas em [staging](https://josepinto1989.github.io/xpeng-analytics-staging/) por avanço direto de main. Auditoria pública de 383 ficheiros passou. [Quality](https://github.com/josepinto1989/xpeng-analytics-staging/actions/runs/49746152861) e [Deploy GitHub Pages](https://github.com/josepinto1989/xpeng-analytics-staging/actions/runs/49746152955) terminaram com sucesso. Produção reconfirmada em 5338f79 após a publicação.

Verificação da página pública em contexto Chromium isolado com ficheiro sintético e GPX. HTTP 200, versão 3.1.0-beta.1, resumo, qualidade, oito viagens com GPS, sete lacunas e recovery.html. Sem erros ou pedidos externos observados, cliente OAuth ausente, apenas chaves staging. Cópias privadas temporárias removidas depois de comparar hashes com originais. A galeria versionada é sintética. Apenas localmente, tmp/story31 contém os ensaios, registos, captura da página pública e recomendação sobre estatísticas em analytics.md.

O presente registo de confirmação é um commit local posterior à publicação, sem alteração de código. Próxima ação — aguardar avaliação do proprietário antes de nova beta ou autorização expressa para produção. Não promover o workflow de staging. Para limitações e recuperação, consultar VALIDATION.md e RELEASE.md.

## 3.1.0-beta.2
Produção cc2e6fb (3.0.6) integrada por merge 0eab9fb, incluindo retenção dos ZIP e testes. THB e AUD, combustível 7 L/100 km, preço EUR 1,80, preferência por moeda, navegação por gestos, exportação 3240 × 4050 e recordes de desempenho com referências XPENG por versão. Passaram suite JS, Simple, Python, Chromium, Firefox e WebKit. Ensaio sintético G6 com reabertura THB verificou 6,53 s medidos e 6,7 s de referência. Próxima ação — publicar só no staging e verificar.

Beta 2 publicada em 0ff8186, Quality 49768558190 e Pages 49768558267 concluídos com sucesso. Verificação online em Chromium isolado com histórico sintético e GPX confirmou versão 3.1.0-beta.2, resumo, qualidade, recuperação, preferências isoladas, ausência de OAuth e de pedidos externos. Produção reconfirmada em cc2e6fb. Próxima ação — aguardar avaliação, sem autorização para produção.

## Beta 3 · Plano
Roadmap em ROADMAP.md. Base 0ff8186 mais registo local 6f890f6. Próxima ação — implementar conquistas, Neste dia e retrospetiva integral. A revisão geral fica para depois da aprovação da beta 3. Sem alterações de produção ou OAuth.

## Implementação beta 3
Plano f411085. Acrescentados marcos datados em Recordes, Neste dia na faixa da Visão geral, comparação homóloga de meses completos e Todo o histórico com exportação. Nenhuma alteração ao formato ou ao Drive. Testes de cálculo passaram com ano bissexto, ausência de observações, lacunas, datas e unidades. Corrigidos o rótulo da data e a construção do cartão homólogo. Próximo passo — validar as capturas e publicar exclusivamente no staging.

5358839 validado nos dois modos em Chromium, Firefox e WebKit. Evidências sintéticas em GALLERY.md e VALIDATION.md. Próxima ação — confirmar Quality, Pages e aplicação online.

## Beta 3 publicada
Staging 09fcde8. GitHub Actions Quality 49796256200 e Pages 49796256280 concluídos com sucesso. HTTP 200 e 3.1.0-beta.3 confirmados online com dados sintéticos. Verificados Neste dia, resumo integral e conquistas, recuperação só de leitura, chaves isoladas e ausência de OAuth ou pedidos externos observados. Produção intocada. Próximo passo — aguardar aprovação da beta 3 antes da fase 2 do ROADMAP.md. O teste pessoal de Drive em produção é reservado para o fim.

## Candidato 3.1.0-rc.1

Beta 3 aprovada. Confirmada a base cc2e6fb. Corrigidos totais por moeda, energia incompleta e tarifas em branco. Adicionados detalhe da poupança e testes de reabertura e comparação. Validações locais em VALIDATION.md. Próximo passo — verificar Quality, Pages e o staging publicado.

## Candidato publicado apenas no staging
075e80f confirmado online, HTTP 200, versão 3.1.0-rc.1. Quality 49801206130 e Pages 49801206070 concluídos com sucesso. Perfil isolado com 730 dias sintéticos, Neste dia, resumo integral, marcos e recuperação só de leitura. Sem erros de página, pedidos externos ou cliente OAuth observados. Chaves locais isoladas. Produção confirmada em cc2e6fb. Aguardar autorização antes de qualquer lançamento. Teste pessoal do Drive reservado para o fim.

## 3.1.2-beta.1 · 18/12/2026
Integrada a base 3.1.1 em 0d5127e, mantendo o workflow exclusivo de staging. Nome automático por local, edição de tarifários, prioridade de preços, custos manuais com vírgula e confirmação no histórico aberto. Testes sintéticos em check-tariffs.mjs e test-ownership-metadata.mjs. Produção depende de aprovação.
