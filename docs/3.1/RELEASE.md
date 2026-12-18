# XPENG Analytics 3.1.2-beta.1 · Tarifários de carregamento

[Experimentar no staging](https://josepinto1989.github.io/xpeng-analytics-staging/) · [Galeria](GALLERY.md) · [Testes e desempenho](VALIDATION.md)

Esta beta parte da versão 3.1.1. Abre uma **cópia** do histórico. O Google Drive está desativado e não é necessária migração manual. A aplicação calcula as novas análises localmente. Não foram instalados serviços de análise de utilização.

## Testar tarifários

1. Em **O meu carro → Tarifários de eletricidade**, escolhe Casa e introduz 0,20. Ao adicionar, o nome em branco assume o local. Repete para Trabalho.
2. Escolhe um tarifário e usa **Editar tarifário** para corrigir o preço sem duplicar o registo. O preço editado também se aplica aos carregamentos anteriores que usam esse tarifário.
3. Uma escolha explícita para um carregamento tem prioridade sobre a seleção automática. Para o mesmo local, a seleção automática usa o tarifário ativo desse local ou o último adicionado para esse local. Sem correspondência, mantém-se o tarifário ativo como alternativa.
4. Em **Avançado → Energia → Carregamentos**, testa o custo manual de uma sessão com 8,50 ou 8.50. Um valor inválido mostra um aviso e preserva o último custo guardado.
5. O aviso de gravação confirma a alteração no histórico aberto. Exporta uma nova cópia para conservar as alterações num ficheiro e volta a abri-la.

## Candidato 1 da 3.1.0

Em **Comparar com combustível**, o preço por litro atualiza a estimativa de combustível, o custo da condução elétrica e a diferença. Se a eletricidade sair mais cara, aparece o custo adicional. Quando a comparação está indisponível, o painel explica porquê.

As categorias de carregamento separam as moedas e o total combinado fica indisponível quando há várias. Uma tarifa vazia deixa de ser interpretada como gratuita. O valor zero continua válido.

## Beta 3

- **Todo o histórico** junta os anos disponíveis na mesma retrospetiva. O período entre a primeira e a última leitura pode ter lacunas. A contagem indica quantos dias tiveram observações. A exportação mostra apenas os anos e a indicação de cobertura.
- **Recordes pessoais → Conquistas pessoais** apresenta distância, viagens, uma volta ao equador (40 075 km), regeneração e um ano de histórico. Os marcos usam registos válidos e mostram quando o total observado atingiu o objetivo. Um ano de histórico mede o tempo entre leituras, não a data de compra. A conquista de 1 000 € de poupança estimada depende da cobertura e dos preços em euros. A data dessa estimativa corresponde ao fim do período.
- **Neste dia** aparece na Visão geral quando há viagens ou cargas do mesmo dia e mês em anos anteriores. Escolhe Outra história para percorrer as recordações disponíveis. Em dias sem correspondência mantém-se a descoberta habitual. No resumo mensal, a comparação com o mesmo mês do ano anterior exige dois meses fechados e observações de condução ou imobilidade em todos os dias.

[Plano para o lançamento](ROADMAP.md)

## Beta 2

- Adicionámos THB e AUD às moedas existentes. As tarifas, os custos e a calculadora usam a mesma lista. Não há conversão cambial automática. Evita voltar a guardar tarifas destas moedas numa versão antiga que ainda não as reconheça.
- A referência inicial é 7 L/100 km e 1,80 €/L. Os valores podem ser alterados e os preços novos são guardados por moeda. Para outras moedas, indica o preço local. O custo de combustível equivalente pode aparecer mesmo sem preço de eletricidade.
- Os recordes incluem a data da velocidade máxima, do 0–100 km/h estimado e do maior valor de aceleração, travagem ou força lateral por eixo. A estimativa usa leituras até 5 km/h e interpola a passagem pelos 100 km/h. A comparação é indicativa, depende da amostragem e usa a variante selecionada nas definições. Referências XPENG do mercado alemão para [G6 2024](https://s-cdn.xpeng.com/commoncms/prod/2025-05-21/206396d2a8934ed588fbd6218d333533.pdf), [G6 2025](https://s-cdn.xpeng.com/commoncms/prod/2026-02-17/1e59f0f585b946bab92a490f63db1d8c.pdf), [G9 2024](https://s-cdn.xpeng.com/commoncms/prod/2025-05-21/c4e7464cd68c4ca892e2b8b6feab7c87.pdf), [G9 2025](https://s-cdn.xpeng.com/commoncms/prod/2026-02-17/29c223a7813c40d5976fd1717282436a.pdf) e [P7](https://store.xpeng.com/de/configurator/p7).
- Integra a correção de retenção de ZIP da 3.0.6. A versão anterior do staging é ad89beb.

## Explorar

Depois da importação, escolhe **Visão geral → Explorar**. O seletor abre o ano, o mês, todo o histórico, os recordes ou a qualidade. O período da história é independente dos filtros do painel. Desliza ou toca nos lados para mudar de cartão. Toca no centro para reproduzir ou pausar. Com o teclado usa as setas, espaço, Home e End. Guardar cria um PNG vertical de 3240 × 4050 píxeis. A imagem contém o período e os valores apresentados. Não inclui datas exatas, localização, identificação, notas ou custos. Confere a imagem antes de a partilhares.

A história do dia usa os 30 dias que terminam na última observação e roda localmente. Podes pedir outra ou ocultá-la. As definições permitem voltar a ativá-la e rever as novidades.

Os recordes usam viagens calculadas pelo motor. A eficiência exige pelo menos duas viagens elegíveis de 10 km e 8 min, sem lacunas e com pelo menos 95% de cobertura energética. Comparam-se cargas de tipo estimado igual com os mesmos extremos de SOC e uma subida de pelo menos 20 pontos. A distância entre cargas é observada, sem extrapolar para 100%. Compara o odómetro com os segmentos registados e exige concordância dentro de 2 km ou 3%, o maior dos dois limites. Abrir um registo ajusta o filtro à sua data ou à do grupo manual que o contém.

A comparação mensal usa o mês civil anterior e distância por dia de condução. Exige dois meses fechados com evidência diária de condução ou imobilidade. Um registo num dia não garante telemetria contínua. A capacidade é uma estimativa móvel de três cargas qualificadas. Para comparar combustível, introduz L/100 km e preço por litro na moeda da tarifa. O cálculo subtrai ao combustível teórico a energia líquida de condução valorizada ao custo médio por kWh entregue à bateria. Exige cobertura diária, energia medida e preços completos numa só moeda. Não inclui despesas de propriedade.

## Proteger e recuperar

1. Conserva fora da aplicação a última cópia válida, os ZIP e os GPX. Se houver alterações abertas noutros separadores, exporta-as separadamente. Nunca limpes os dados do domínio partilhado.
2. Em caso de falha, usa a [recuperação de staging](https://josepinto1989.github.io/xpeng-analytics-staging/recovery.html) no mesmo perfil. Descarrega as versões atual e anterior para nomes diferentes. A página só lê a base de staging.
3. Abre uma cópia num perfil separado, sem persistência automática. Verifica veículo, datas, leituras, viagens, carga, percursos, custos e XOS. Se houver um SHA-256 externo, compara-o. Um índice antigo pode ser reconstruído a partir dos blocos verificados. Uma falha de integridade exige outra cópia válida.
4. Adiciona originais em falta apenas ao histórico do mesmo carro. Os RAW por si só não recuperam configurações manuais. Exporta para outro ficheiro, reabre e confirma os resultados antes de o adotares.
5. Para reverter a aplicação, repõe apenas no staging a árvore validada de 0ff8186 por novo commit, incluindo o workflow de staging. Aguarda Quality e Pages e verifica a versão publicada. Não faças reset à origem, não uses a RC2 nem guardes pela 2.8.

## English

Beta 3 adds Your Lifetime in Motion, Achievements under Personal records and On this day in Overview. Year-over-year comparisons are available for fully covered months. Beta 2 adds THB and AUD, editable fuel defaults, dated performance records and variant-specific manufacturer comparisons. Swipe between cards or tap the centre to play or pause. Save exports a 3240 × 4050 image. Open a copy of your history and choose **Overview → Explore** for annual and monthly stories, records and data quality. The date range is independent of dashboard filters. Settings restores the daily story and reopens release news. PNGs exclude locations, exact dates, identifiers and costs. No manual migration is required. Drive is disabled in staging. Keep your original files and use [read-only recovery](https://josepinto1989.github.io/xpeng-analytics-staging/recovery.html) in the same profile to download both copies before attempting recovery. Never clear shared site storage.
