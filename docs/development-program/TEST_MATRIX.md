# Validação inicial · 2026-12-18

| Verificação | Resultado |
|---|---|
| Git remoto, versão declarada e JavaScript servido por Pages | Coincidem nos dois ambientes. |
| Comparação integral das árvores Git | Paridade funcional. Ver DECISIONS. |
| Canal e Drive | Workflow de staging com cliente vazio. Sem domínio de cliente OAuth no módulo principal publicado. |
| Ambiente local | Dependências instaladas com pnpm 11.25.0, lockfile congelado e scripts de instalação desativados. |
| Testes funcionais, navegadores, isolamento em execução e históricos | Pendentes. A checklist seguinte define a cobertura futura. |

# 10. TESTES E VALIDAÇÃO

Cada implementação deve ser acompanhada pelos testes relevantes.

Utilizar os scripts e ferramentas existentes no projeto antes de criar
novas infraestruturas.

Validar de acordo com o impacto da alteração:

## Funcionalidade

- Modo Simples.
- Modo Avançado.
- Navegação.
- Pesquisa.
- Filtros.
- Seleção de registos.
- Persistência.
- Configurações.
- Importação.
- Exportação.
- Recuperação.

## Interface

- Português de Portugal.
- Inglês.
- Tema claro.
- Tema escuro.
- Unidades métricas.
- Unidades imperiais.
- Desktop.
- Telemóvel.
- Diferentes larguras de ecrã.
- Navegação por teclado.
- Estados vazios e incompletos.

## Dados

- Histórico vazio.
- Histórico curto.
- Histórico com vários anos.
- Dados incompletos.
- Duplicados.
- Sobreposições.
- Ficheiros danificados.
- Dados fora de ordem.
- Diferentes modelos XPENG.
- Tarifários gratuitos.
- Tarifários mistos.
- Diferentes moedas.
- Cargas com e sem preços.
- Alterações de configurações.
- Importação incremental.
- Gravação e reabertura.

## Compatibilidade

- Carregar uma cópia sintética de um histórico da versão anterior.
- Confirmar todos os metadados relevantes.
- Alterar dados.
- Guardar.
- Reabrir.
- Comparar os dados antes e depois.
- Garantir que não existem perdas silenciosas.

## Navegadores

Sempre que aplicável, validar em:

- Chromium.
- Firefox.
- WebKit.

Distinguir testes com emulação móvel de testes em dispositivos físicos.

## Google Drive

Utilizar exclusivamente simulações isoladas para:

- Autorização.
- Mudança de conta.
- Expiração de sessão.
- Gravação.
- Recuperação.
- Preferências.
- Arquivo de ZIP.
- Arquivo de GPS.
- Interrupções.
- Erros de rede.
- Retenção.
- Ficheiros duplicados.

Nunca executar testes destrutivos numa conta Google real.

## Publicação

Antes de publicar no staging:

- Confirmar o destino Git.
- Rever as alterações.
- Executar testes relevantes.
- Executar a compilação.
- Executar auditoria de ficheiros públicos.
- Confirmar ausência de dados pessoais.
- Confirmar ausência de OAuth.
- Confirmar isolamento do staging.

Depois de publicar:

- Verificar os workflows do GitHub.
- Confirmar a publicação do GitHub Pages.
- Verificar a versão online.
- Realizar pelo menos uma validação funcional relacionada com a alteração.
- Atualizar o estado do projeto.

Não declarar testes realizados quando não foram executados.

Se existirem limitações, identificá-las claramente.

## Auditoria documental

2026-12-18 · scripts/audit_public_tree.py passou em 404 ficheiros. Sem compilação ou publicação nesta preparação.

## 3.1.3-A · 2026-12-18 · 8d2132d

| Teste | Resultado local |
|---|---|
| Referência anterior | Casa ativa 8 €, Trabalho ativo 4 € no cálculo mensal e PDF. Visão geral 6 €. |
| test-charging-costs.mjs | 6 € em ambas as seleções. Verificado texto desenhado no PDF, detalhe diário, sessões, locais, filtro, CSV, moedas, bi-horário, substituições e preços incompletos. |
| Regressão | 4 testes Python, pnpm test, test:phase18 e test:phase-a passaram. PT e EN com 1850 chaves. Drive só simulado. |
| Históricos | Criados dois ficheiros com o motor de ffd098e e duas cargas sintéticas de 20 kWh cada. Abrir, mudar Casa para 5 € manuais, exportar, reabrir. Total 7 €. Metadados, sessões e dias preservados. |
| Navegadores | Chromium e Firefox em EN imperial e WebKit em PT métrico. Avançado, resumo mensal, relatório, preço por teclado, 0,25 → 10 €, inválido bloqueado, zero, reposição, largura de 390 px e PDF. Simples em Chromium PT e EN. Apenas emulação móvel. |
| Build | Compilação staging e prepare-staging passaram. Sem OAuth no pacote, recursos locais. Chaves observadas com prefixo staging. |
