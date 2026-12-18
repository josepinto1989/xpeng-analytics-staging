# XPENG Analytics · Sequência e critérios de aceitação

3.1.3-A implementada em 3.1.3-beta.1, pendente de aprovação. B a E e versões seguintes por iniciar. Cada linha depende da aprovação do incremento anterior. Para concluir, cumprir também a matriz de testes aplicável, validar no staging e registar a decisão do proprietário.

| Versão | Base técnica | Evidência necessária |
|---|---|---|
| 3.1.3 | 3.1.2-beta.1 | A custos coerentes, B pesquisa bilingue, C recordes consistentes, D cópias fiáveis, E ausência distinta de zero. Validar A a E separadamente. |
| 3.2 | Custos por sessão | Reconciliar períodos, moedas, custos de propriedade e exportações sem duplicação. |
| 3.3 | Estado das cópias e metadados | Recuperar históricos sintéticos de 1, 2, 3 e 5 anos sem perdas. |
| 3.4 | Histórico isolado | Percorrer demonstração, pesquisa e atalhos nos dois modos com teclado e em ecrã estreito. |
| 3.5 | Cobertura e medições | Reconciliar energia em casos conhecidos e sinalizar lacunas. |
| 3.6 | Energia e GPS local | Validar agrupamentos corrigíveis e comparações em trajetos sintéticos. |
| 3.7 | Energia e condições comparáveis | Validar estimativas, incerteza e distinção do BMS. |
| 3.8 | Percursos, capacidade e custos | Conferir cenários com dados observados e limites visíveis. |
| 3.9 | Previsões individuais | Avaliar cronologicamente contra referências e definir limiares antes da promoção. |
| 4.0 | Critérios quantitativos de 3.9 | Cumprir todos os requisitos finais abaixo ou permanecer em 3.9.x. |

# 8. ROADMAP DE DESENVOLVIMENTO

O roadmap está organizado em quatro grandes etapas:

3.1.3 a 3.4 — CONSOLIDAR
3.5 a 3.7 — COMPREENDER
3.8 a 3.9 — ANTECIPAR
4.0 — PERSONAL EV INTELLIGENCE

As versões seguintes representam uma direção estratégica.
A implementação é incremental e depende da aprovação de cada fase.

## Versão 3.1.3 — CONSISTENCY & RELIABILITY

Prioridade máxima.

Esta versão é dedicada à correção de inconsistências existentes.

Não acrescentar grandes funcionalidades novas.

Uma análise independente da versão 3.1.2 identificou os seguintes
problemas que devem ser reproduzidos, investigados e corrigidos.

### 3.1.3-A — Consistência dos custos

A aplicação apresenta resultados diferentes entre a Visão geral,
o resumo mensal, o relatório e o PDF.

Caso reproduzido:

- Casa: 20 kWh a 0,20 €/kWh = 4 €.
- Trabalho: 20 kWh a 0,10 €/kWh = 2 €.
- Custo total esperado = 6 €.

A Visão geral apresenta 6 €.

O resumo mensal pode apresentar 4 € quando Trabalho está ativo,
ou 8 € quando Casa está ativa.

O relatório e o PDF também podem utilizar um preço uniforme.

Rever especialmente:

- web/src/Dashboard.jsx
- web/src/simple-dashboard-model.js
- web/src/ownership-metadata.js
- web/src/ownership-intelligence.js
- web/src/personal-ev-analytics.js
- web/src/monthly-summary.js
- web/src/report-pdf.js
- web/src/motion.js
- Exportações e restantes consumidores dos custos.

Implementar uma fonte comum de cálculo por sessão.

Preservar:

- Custos manuais.
- Carregamentos gratuitos.
- Tarifários individuais.
- Tarifários por localização.
- Tarifários bi-horários.
- Tarifário geral.
- Moedas.
- Cobertura de preços.
- Consumos e energia da rede.

Permitir simulações a preço uniforme apenas quando forem claramente
identificadas como simulações.

Garantir que todos os indicadores equivalentes utilizam a mesma base.

### 3.1.3-B — Pesquisa global

Corrigir a pesquisa por categorias traduzidas.

Atualmente, uma carga classificada como Casa pode ser encontrada
pesquisando "home" mas não "casa".

Permitir encontrar, em português e inglês:

- Casa.
- Trabalho.
- Público.
- Tarifários.
- Recordes.
- Destaques.
- Conquistas.
- Poupanças.
- Google Drive.
- Qualidade dos dados.
- Definições.
- Relatórios.
- Funcionalidades existentes.

Garantir que o resultado conduz diretamente à área relevante.

### 3.1.3-C — Recordes e Destaques

Rever os critérios utilizados em:

- lifetime-highlights.js
- motion.js
- Recordes pessoais.
- Destaques.
- Histórias e retrospetivas.

Caso reproduzido:

Uma viagem válida a 90 km/h e outra a 120 km/h com lacunas podem
produzir um recorde de 90 km/h numa área e 120 km/h noutra.

Uniformizar critérios e explicar exclusões.

Preservar a possibilidade de consultar os dados brutos quando fizer sentido.

### 3.1.3-D — Estado dos backups

Rever data-protection.js e a lógica de proteção dos históricos.

Atualmente, o indicador de cópia atualizada pode depender apenas da
data final da telemetria.

Uma alteração de tarifário, configuração, GPS ou anotação pode não
ser identificada como alteração pendente.

Distinguir:

- Última leitura de dados.
- Última alteração do histórico.
- Última gravação local.
- Última cópia confirmada no Drive.
- Alterações ainda por guardar.

Não alterar OAuth.

Testar com Drive simulado.

### 3.1.3-E — Dados indisponíveis

Rever indicadores que apresentam zero quando não existem amostras
suficientes.

Distinguir zero real de ausência de dados, incluindo custos, energia,
consumo estacionado, eficiência, bateria e cálculos comparativos.

Critério de conclusão:

Resultados consistentes entre áreas equivalentes, testes de regressão
e confirmação de que os históricos anteriores continuam compatíveis.

## Versão 3.2 — SMART COSTS

Objetivo:
Permitir conhecer o custo real estimado de utilização e propriedade
do veículo ao longo do tempo.

Funcionalidades:

- Tarifários com data de início e fim.
- Histórico de preços da eletricidade.
- Histórico de preços dos combustíveis.
- Distinção entre corrigir uma tarifa antiga e aplicar uma tarifa nova.
- Preservação dos custos históricos.
- Custos separados entre Casa, Trabalho, Público e Outros.
- Comparações mensais e anuais.
- Poupanças por período.
- Custo por 100 km e por 100 milhas.
- Custos previstos versus observados.
- Simulador de alteração de tarifário.
- Custos totais de propriedade.
- Separação entre compra, depreciação, seguro, manutenção,
  financiamento, pneus e energia.
- Prevenção de dupla contabilização.
- Exportação coerente para relatórios, PDF e CSV.

Preservar os valores de referência de combustível:

- 7 litros por 100 km.
- 1,80 € por litro.

Permitir personalização e guardar os preços por moeda.

Manter as 11 moedas já suportadas, incluindo THB e AUD.

Não introduzir conversões cambiais automáticas.

Antes de alterar o modelo de dados, definir como os históricos anteriores
serão interpretados sem inventar datas de vigência.

## Versão 3.3 — SAFE HISTORY

Objetivo:
Simplificar a gestão do histórico e reforçar a confiança nos dados.

Funcionalidades:

- Centro unificado de gestão do histórico.
- Estado individual das cópias locais e do Drive.
- Alterações pendentes de gravação.
- Data das últimas cópias confirmadas.
- Cobertura do histórico.
- Deteção de períodos em falta.
- Pré-visualização do resultado de uma importação.
- Identificação de duplicados e sobreposições.
- Verificação de integridade do histórico.
- Revisão da integridade global do manifesto.
- Recuperação orientada da versão anterior.
- Melhorias de desempenho com históricos extensos.
- Limites de memória e tratamento de ficheiros danificados.
- Revisão das regras de retenção dos ZIP originais.
- Informação clara sobre operações que possam eliminar ou mover ficheiros.

Preservar as políticas existentes de retenção dos originais e backups
até existir uma decisão explícita do proprietário para as modificar.

Não alterar silenciosamente procedimentos de limpeza ou eliminação.

Testar históricos equivalentes a 1, 2, 3 e 5 anos, com dados sintéticos.

Testar recuperação, interrupções, ficheiros inválidos e importações
incrementais.

## Versão 3.4 — SIMPLICITY & EXPERIENCE

Objetivo:
Simplificar a experiência de utilização e tornar as funcionalidades
mais fáceis de descobrir.

Funcionalidades:

- Modo de demonstração com histórico exclusivamente sintético.
- Demonstração isolada dos históricos reais.
- Pesquisa global por funcionalidades e ações.
- Favoritos.
- Atalhos personalizados.
- Página inicial configurável.
- Melhorias da utilização em telemóvel.
- Melhorias de acessibilidade.
- Navegação por teclado.
- Revisão das traduções.
- Revisão de unidades e formatos locais.
- Melhoria da primeira utilização.
- Redução de textos excessivamente técnicos no modo Simples.
- Novidades discretas em atualizações pequenas.
- Ligações diretas entre indicadores e configurações.
- Melhor aproveitamento do espaço disponível.
- Consolidação de funcionalidades duplicadas.

Rever particularmente:

- Recordes e Destaques.
- Configurações de tarifários.
- Calculadoras independentes.
- Avisos repetitivos.
- Indicadores redundantes.
- Gráficos técnicos no modo Simples.

Quando não existir histórico suficiente para comparações, apresentar
informação útil sobre os dados disponíveis e as próximas ações.

Não eliminar funcionalidades relevantes sem aprovação.

## Versão 3.5 — ENERGY INTELLIGENCE

Objetivo:
Explicar para onde vai a energia do veículo.

Funcionalidades:

- Visualização opcional do fluxo energético.
- Energia recebida da rede.
- Energia recebida pela bateria.
- Perdas de carregamento.
- Energia utilizada durante a condução.
- Energia recuperada por regeneração.
- Consumo observado com o veículo estacionado.
- Variação da energia armazenada.
- Energia não explicada.
- Comparação mensal.
- Comparação sazonal.
- Evolução da eficiência energética.

Criar uma representação visual clara do balanço energético.

Garantir matematicamente que a energia regenerada não é contabilizada
duas vezes.

Não apresentar um balanço fechado quando existirem intervalos sem dados.

Apenas discriminar climatização, XGuard, sistemas auxiliares ou outros
consumos específicos quando a telemetria permitir identificar essas
componentes com confiança.

Não inventar repartições energéticas.

## Versão 3.6 — MY DRIVING PATTERNS

Objetivo:
Identificar padrões pessoais de utilização e percursos habituais.

Funcionalidades:

- Reconhecimento de percursos repetidos.
- Agrupamento de trajetos semelhantes.
- Comparação do mesmo percurso em diferentes dias.
- Melhor e pior consumo em condições comparáveis.
- Identificação de hábitos de condução.
- Análise de horários habituais.
- Relação entre velocidade e consumo.
- Relação entre temperatura e consumo.
- Comparação de configurações do veículo.
- Evolução do comportamento de condução.
- Deteção de alterações relevantes nos padrões habituais.
- Possibilidade de corrigir associações automáticas.
- Possibilidade de eliminar ou ocultar agrupamentos.

O processamento GPS deve permanecer local.

Respeitar a privacidade de localizações, percursos e dados pessoais.

Não assumir condições de trânsito ou meteorologia quando estas não
estiverem disponíveis.

Distinguir correlação de causalidade.

## Versão 3.7 — BATTERY INTELLIGENCE

Objetivo:
Melhorar a compreensão da bateria e a qualidade das estimativas.

Funcionalidades:

- Evolução da capacidade útil estimada.
- Evolução da saúde relativa da bateria.
- Comparação de medições em condições equivalentes.
- Intervalos de incerteza.
- Histórico de exposição a temperaturas.
- Ciclos equivalentes.
- Exposição a carregamentos rápidos.
- Tempo observado em níveis de bateria extremos.
- Comparação de curvas pessoais de carregamento.
- Comparação com dados oficiais dos fabricantes, quando disponíveis.
- Evolução da velocidade de carregamento.
- Relatório melhorado de condição da bateria.
- Possibilidade de gerar um relatório para acompanhamento e venda.

Reutilizar os cálculos e relatórios já existentes.

Distinguir claramente:

- Capacidade nominal.
- Capacidade útil.
- Capacidade estimada.
- SOH relativo.
- SOH oficial do BMS, apenas se disponível.

Não confundir variações sazonais com degradação permanente.

Não apresentar diagnósticos mecânicos ou conclusões clínicas sobre
a bateria sem dados suficientes.

Verificar referências oficiais por modelo, variante, mercado e ano.

Não inventar especificações dos fabricantes.

## Versão 3.8 — PREDICTIVE RANGE & CHARGING

Objetivo:
Antecipar o comportamento do veículo com base no histórico individual.

Funcionalidades:

- Estimativa de autonomia personalizada.
- Previsão de consumo por velocidade.
- Previsão de consumo em percursos conhecidos.
- Estimativa da percentagem de bateria à chegada.
- Previsão do tempo de carregamento.
- Estimativa do custo da deslocação.
- Comparação entre estratégias de carregamento.
- Simulação de diferentes percentagens de partida.
- Simulação de reservas à chegada.
- Comparação de velocidades.
- Intervalos de resultados prováveis.
- Identificação das principais fontes de incerteza.

Integrar os simuladores e curvas pessoais que já existem.

Não duplicar calculadoras.

Não depender de APIs externas para o funcionamento principal.

Não apresentar previsões como garantias de autonomia ou de chegada.

## Versão 3.9 — PERSONAL EV MODEL PREVIEW

Objetivo:
Construir, integrar e validar o modelo personalizado do veículo
antes da versão 4.0.

Funcionalidades:

- Modelo individual por veículo.
- Integração das curvas pessoais de consumo.
- Integração das curvas de carregamento.
- Integração da capacidade útil estimada.
- Influência da temperatura.
- Influência da velocidade.
- Influência das configurações.
- Influência dos percursos habituais.
- Influência do histórico de utilização.
- Avaliação da quantidade e qualidade dos dados.
- Comparação entre valores previstos e resultados observados.
- Medição dos erros de previsão.
- Melhoria progressiva com novos dados.
- Revisão de desempenho.
- Revisão de compatibilidade.
- Revisão global da interface.

Implementar validação retrospetiva temporal.

Uma previsão para uma viagem ou carregamento passado só pode utilizar
a informação que estava disponível antes desse evento.

Evitar fuga de informação entre os dados de treino e validação.

Comparar o modelo com referências simples, incluindo:

- Média histórica do próprio veículo.
- Média recente.
- Consumo por intervalo de velocidade.
- Curva de carregamento existente.

Medir, quando aplicável:

- Erro absoluto médio.
- Erro mediano.
- Percentis de erro.
- Cobertura das previsões.
- Comportamento com poucos dados.
- Comportamento em diferentes condições.
- Fiabilidade dos intervalos de previsão.

Definir e apresentar critérios quantitativos de aceitação antes de
promover o modelo para a versão 4.0.

A versão 3.9 deve permitir avaliar o modelo em modo experimental.

## Versão 4.0 — YOUR PERSONAL EV INTELLIGENCE

Objetivo estratégico:
Transformar o XPENG Analytics numa aplicação de inteligência pessoal
do veículo, capaz de interpretar o passado, compreender o presente
e antecipar cenários futuros.

A funcionalidade central será o Personal EV Model.

O modelo deverá combinar:

- Consumo real.
- Eficiência.
- Hábitos de condução.
- Capacidade útil.
- Velocidade.
- Percursos habituais.
- Comportamento térmico.
- Curvas de carregamento.
- Custos energéticos.
- Configurações do veículo.
- Histórico individual.

A aplicação deverá ajudar a responder a perguntas como:

- Quanto vou consumir nesta deslocação?
- Qual será a bateria estimada à chegada?
- Quanto tempo preciso de carregar?
- Quanto poderá custar esta viagem?
- Qual seria a diferença entre duas estratégias de carregamento?
- Como evoluiu a eficiência do meu veículo?
- Que tarifário teria sido mais vantajoso nos últimos meses?
- O comportamento observado está dentro do meu padrão habitual?

Criar uma experiência integrada entre análise histórica, simulação,
previsão e recomendações explicáveis.

A inteligência deverá funcionar localmente.

Não existe obrigatoriedade de utilizar modelos de linguagem,
inteligência artificial generativa, servidores ou serviços externos.

Preferir métodos estatísticos e modelos locais quando forem suficientes.

A versão 4.0 só deverá ser considerada pronta quando:

- O modelo demonstrar melhoria sobre referências simples.
- O erro tiver sido avaliado com dados independentes.
- A incerteza estiver visível.
- A aplicação reconhecer situações com dados insuficientes.
- Os históricos antigos continuarem compatíveis.
- A aplicação mantiver bom desempenho.
- A privacidade permanecer preservada.
- O proprietário aprovar a experiência final.

Se estes critérios não forem atingidos, manter o projeto em 3.9.x
até a sua resolução.

Não lançar uma versão 4.0 apenas para cumprir uma numeração.
