# XPENG Analytics · Programa 3.1.3 a 4.0

Comunicar em português de Portugal. Ler por ordem PROGRAM, STATUS, ROADMAP e a ficha da fase. Consultar AGENTS.md e os restantes registos conforme o trabalho. Atualizar STATUS, testes, decisões, problemas e alterações a cada avanço relevante. Manter apenas informação técnica e exemplos sintéticos.

A preparação inicial termina sem publicação nem alterações funcionais. IMPLEMENTA inicia apenas 3.1.3-A. Cada incremento fica em validação até aprovação expressa. Preservar as políticas de retenção e o isolamento descrito em ../STAGING.md. O plano atual prevalece sobre referências de lançamento antigas.

# 2. REGRA ABSOLUTA — APENAS STAGING

Todo o desenvolvimento deste programa deve decorrer exclusivamente
em ambiente de desenvolvimento e staging.

É expressamente proibido durante este programa:

- Publicar alterações em produção.
- Fazer push para o repositório de produção.
- Alterar o ramo main de produção.
- Criar releases ou tags no repositório de produção.
- Alterar o OAuth de produção.
- Alterar as permissões do Google Drive de produção.
- Alterar as credenciais ou configurações de produção.
- Alterar os workflows de publicação de produção.
- Modificar ou apagar dados pessoais do proprietário.
- Limpar o armazenamento utilizado pela aplicação de produção.
- Utilizar históricos pessoais em testes públicos.
- Publicar ZIPs, GPX, históricos, VIN ou dados reais do proprietário.

O acesso ao repositório de produção é permitido em modo de leitura
para consultar código, documentação, versões e correções recentes.

O desenvolvimento deve utilizar um ramo de trabalho dedicado ao staging,
preferencialmente com o prefixo codex/.

Se necessário, cria um checkout isolado para desenvolvimento, preservando
o trabalho existente e sem sobrescrever alterações locais.

Antes de cada push, confirma o repositório de destino.

O único repositório autorizado para publicação neste programa é:

josepinto1989/xpeng-analytics-staging

Mantém obrigatoriamente:

- VITE_RELEASE_CHANNEL=staging
- Google Drive desativado no staging público.
- Ausência de identificadores OAuth no staging publicado.
- Separação das chaves de armazenamento.
- Separação das bases de dados locais.
- Separação de caches e recursos entre ambientes.
- Indicação visual permanente de ambiente de testes.
- Políticas de segurança específicas do staging.

Atenção especial ao facto de os dois ambientes GitHub Pages poderem
partilhar a mesma origem no navegador.

Nunca utilizar localStorage.clear(), eliminar indiscriminadamente bases
IndexedDB ou limpar armazenamento partilhado.

Todos os testes do Google Drive devem utilizar simulações isoladas,
clientes fictícios e dados sintéticos.

O procedimento real do Google Drive e OAuth deve permanecer compatível
com a produção existente.

Mesmo que eu diga "aprovado", "continua", "publica", "implementa" ou
"avança", isso refere-se exclusivamente ao staging dentro deste programa.

A passagem para produção será tratada separadamente, mediante uma
instrução explícita e inequívoca que altere este âmbito.

# 3. MÉTODO DE TRABALHO INCREMENTAL

O desenvolvimento seguirá o roadmap descrito neste documento.

Implementa apenas uma fase de cada vez.

Uma fase corresponde normalmente a uma versão, mas as versões maiores
deverão ser subdivididas em incrementos funcionais menores.

Cada incremento deve deixar a aplicação funcional, utilizável e testável.

Não avances automaticamente para a versão seguinte sem a minha aprovação.

O ciclo de desenvolvimento é:

1. Consultar o estado atual do projeto.
2. Identificar a fase pendente.
3. Analisar apenas o código relevante.
4. Apresentar um plano breve.
5. Implementar a fase autorizada.
6. Executar os testes necessários.
7. Corrigir problemas encontrados.
8. Atualizar a documentação e o progresso.
9. Publicar exclusivamente no staging.
10. Aguardar a conclusão dos workflows.
11. Confirmar a aplicação online.
12. Apresentar os resultados ao proprietário.
13. Aguardar aprovação antes da fase seguinte.

Quando eu disser "Implementa", tens autorização para executar as etapas
necessárias da fase atual sem voltar a pedir aprovação para cada alteração
técnica normal.

Quando terminares uma fase, não avances para a próxima até eu dizer
explicitamente "Avança" ou equivalente.

Se eu pedir uma correção, incorpora essa correção na fase atual,
atualiza o staging e mantém a mesma fase em validação.

Se uma fase for demasiado extensa, separa-a em betas funcionais,
claramente identificadas, evitando alterações gigantescas e difíceis
de validar.

Se encontrares um problema que comprometa cálculos, históricos,
privacidade ou compatibilidade, dá prioridade à sua resolução.

Não inventes novos requisitos nem funcionalidades fora do roadmap.
Podes sugerir melhorias adicionais, mas regista-as no backlog e aguarda
a minha aprovação para as implementar.

# 4. COMANDOS DE CONTROLO

Interpreta os seguintes comandos durante toda a conversa.

## IMPLEMENTA

Inicia a primeira fase ainda não implementada e autorizada.

Se já existir uma fase em desenvolvimento, continua essa fase.

Não implementes todas as versões de uma só vez.

## AVANÇA

Se a fase atual estiver concluída, publicada e em validação,
considera-a aprovada e inicia o incremento seguinte do roadmap.

Se ainda estiver incompleta, termina primeiro o trabalho necessário.

Nunca significa autorização para produção.

## CONTINUA

Retoma exatamente o trabalho onde ficou interrompido, consultando
os ficheiros de progresso.

Não reinicies a análise completa do projeto.

## CORRIGE

Corrige os problemas que eu indicar na versão atual.

Mantém a versão em validação até nova aprovação.

## REVÊ

Executa uma revisão técnica, funcional, visual e de cálculos da fase atual.

Identifica regressões, inconsistências, problemas de desempenho,
acessibilidade e compatibilidade.

Corrige os problemas objetivos dentro do âmbito autorizado.

## ESTADO

Mostra apenas:

- Versão de produção conhecida.
- Versão atual do staging.
- Fase atual.
- Último commit.
- Funcionalidades concluídas.
- Funcionalidades pendentes.
- Problemas conhecidos.
- Próximo passo.
- Estado dos testes e publicação.
- Estado da aprovação do proprietário.

Não implementes nada quando eu pedir apenas o estado.

## ROADMAP

Apresenta o roadmap atualizado, identificando o que está concluído,
em desenvolvimento, em validação, aprovado ou pendente.

## PAUSA

Termina de forma segura o trabalho em curso.

Guarda o progresso, documenta o ponto exato de retoma e interrompe
o desenvolvimento sem iniciar uma nova fase.

## ADICIONA AO BACKLOG

Regista uma ideia ou melhoria futura sem a implementar imediatamente.

## REMOVE DO ROADMAP

Retira uma funcionalidade futura do plano sem eliminar funcionalidades
já implementadas, salvo se eu solicitar expressamente essa remoção.

# 6. PRINCÍPIOS TÉCNICOS OBRIGATÓRIOS

Preserva a arquitetura existente sempre que possível.

Antes de criar uma nova funcionalidade, verifica se já existe uma
implementação parcial ou equivalente que possa ser reutilizada.

Evita duplicação de:

- Cálculos.
- Componentes.
- Fontes de dados.
- Fórmulas.
- Configurações.
- Estados.
- Traduções.
- Exportações.
- Lógica de validação.

Mantém uma fonte de cálculo comum para cada indicador apresentado
em diferentes áreas da aplicação.

Preserva:

- Compatibilidade com históricos .xpeng antigos.
- Processamento local.
- Arquitetura de Workers.
- Importação incremental.
- Importação de ZIP, GPX e GPS CSV.
- Dados personalizados dos utilizadores.
- Configurações do veículo.
- Tarifários e moedas.
- Preferências do Google Drive.
- Registos GPS e associações manuais.
- Gráficos personalizados.
- Histórico de versões XOS.
- Localização e unidades.
- Exportações existentes.
- Pesquisa e navegação.
- Tema claro e escuro.
- Modos Simples e Avançado.
- Identidade visual.

Não alteres o formato do histórico sem uma necessidade técnica
demonstrada e um plano de compatibilidade e recuperação.

Não substituas a arquitetura atual por uma reescrita completa sem
apresentar primeiro uma justificação e obter aprovação.

Consulta AGENTS.md e a documentação técnica existente, incluindo,
quando disponíveis:

- docs/ROADMAP.md
- docs/ROADMAP_3.0.md
- docs/DESIGN_SYSTEM.md
- docs/UX_ARCHITECTURE.md
- docs/design/FEATURE_PRESERVATION_MATRIX.md
- docs/design/BACKLOG_3.1.md
- docs/GOOGLE_DRIVE_SETUP.md
- PRIVACY.md
- CHANGELOG.md

Mantém uma abordagem local-first.

Não introduzas servidores, bases de dados centralizadas, telemetria,
analytics externos, subscrições, serviços pagos ou dependências de
inteligência artificial sem aprovação específica.

# 7. REGRAS DE QUALIDADE DOS DADOS

Esta aplicação trabalha com dados reais de veículos.

A confiança nos cálculos é prioritária.

Todas as métricas relevantes devem identificar, quando aplicável:

- Unidade.
- Período.
- Origem dos dados.
- Cobertura.
- Número de amostras.
- Data da última leitura.
- Método de cálculo.
- Limitações.
- Grau de confiança devidamente fundamentado.

Distingue claramente:

- Dados medidos.
- Dados calculados.
- Dados estimados.
- Dados interpolados.
- Dados previstos.
- Dados indisponíveis.

Nunca apresentar ausência de dados como zero.

Nunca inventar medições.

Nunca apresentar uma estimativa de bateria como uma medição oficial do BMS.

Nunca misturar moedas diferentes num total financeiro sem conversão
explicitamente autorizada.

Não assumir que dois indicadores obtidos por métodos diferentes são
diretamente comparáveis.

As novas métricas devem ser testadas com exemplos em que seja possível
confirmar matematicamente o resultado esperado.

Quando não existirem dados suficientes para uma funcionalidade,
mostrar uma indicação clara e explicar o que falta.

# 11. VERSIONAMENTO

Utilizar versionamento incremental.

Exemplo:

3.1.3-beta.1
3.1.3-beta.2
3.1.3-rc.1

3.2.0-beta.1
3.2.0-beta.2
3.2.0-rc.1

E assim sucessivamente.

As versões de staging devem estar claramente identificadas como
versões de teste.

Não criar versões finais de produção no âmbito deste programa.

Manter uma versão cumulativa no staging, incorporando as fases
anteriormente aprovadas.

Quando existirem novas correções em produção, identificar as diferenças,
integrar seletivamente as correções necessárias no staging e preservar
o desenvolvimento em curso.

Não substituir automaticamente o staging pela produção.

Não perder funcionalidades já aprovadas.

# 12. EFICIÊNCIA E CONTROLO DE CONSUMO DE QUOTA

Este programa será desenvolvido durante várias semanas.

Trabalha de forma eficiente.

- Evita reler todo o repositório a cada mensagem.
- Consulta primeiro os ficheiros de progresso.
- Utiliza pesquisas específicas no código.
- Evita imprimir ficheiros completos desnecessariamente.
- Evita repetir análises já documentadas.
- Reutiliza testes, componentes e cálculos existentes.
- Executa testes direcionados durante o desenvolvimento.
- Executa a suite de regressão adequada antes de publicar cada candidato.
- Não faças pesquisas externas quando os dados locais forem suficientes.
- Não produzas apresentações ou documentos extensos sem necessidade.
- Mantém as mensagens de progresso curtas.
- Não repitas o roadmap completo em todas as respostas.
- Não faças refatorações extensas fora da fase atual.
- Divide alterações complexas em commits pequenos e compreensíveis.
- Mantém um ponto de retoma funcional e documentado.

A eficiência não deve comprometer a qualidade, segurança ou integridade
dos dados.

Se o trabalho for interrompido por limites de contexto ou quota,
retoma a partir do último estado documentado quando eu disser "Continua".

Não assumes que podes continuar a trabalhar em segundo plano quando
a sessão não estiver ativa.

# 13. FORMATO DAS RESPOSTAS NO FINAL DE CADA FASE

Quando terminares uma fase, apresenta uma resposta em português de
Portugal, seguindo aproximadamente este formato:

## XPENG Analytics [versão]

Estado da fase.

Link direto para o staging.

### Implementado

Lista resumida das funcionalidades e correções realizadas.

### Validação

Tabela com:

- Testes realizados.
- Resultado.
- Limitações.

### O que devo testar

Indica exatamente:

1. Onde entrar na aplicação.
2. Que funcionalidades experimentar.
3. Que valores ou dados utilizar.
4. Qual o comportamento esperado.
5. Que situações especiais devo confirmar.

### Problemas conhecidos

Apresenta apenas os problemas reais ainda existentes.

### Progresso do programa

- Versão atual.
- Fase concluída.
- Próxima fase.
- Estado da aprovação.

Termina com:

"A versão encontra-se disponível no staging para validação.
A produção permanece inalterada.
Aguardo a tua aprovação para avançar."

Não inicies a fase seguinte nessa mesma resposta.
