# XPENG Analytics 3.1.0-beta.1 · Your Driving Story

[Experimentar no staging](https://josepinto1989.github.io/xpeng-analytics-staging/) · [Galeria](GALLERY.md) · [Testes e desempenho](VALIDATION.md)

Esta beta parte da versão 3.0.5. Abre uma **cópia** do histórico. O Google Drive está desativado e não é necessária migração manual. A aplicação calcula as novas análises localmente. Não foram instalados serviços de análise de utilização.

## Explorar

Depois da importação, escolhe **Visão geral → Explorar**. O seletor abre o ano, o mês, os recordes ou a qualidade. O período da história é independente dos filtros do painel. Podes avançar com as setas, iniciar ou pausar a reprodução, saltar para o resumo e exportar PNG quadrado, vertical 4∶5 ou 9∶16. A imagem contém o período e os valores apresentados. Não inclui datas exatas, localização, identificação, notas ou custos. Confere a imagem antes de a partilhares.

A história do dia usa os 30 dias que terminam na última observação e roda localmente. Podes pedir outra ou ocultá-la. As definições permitem voltar a ativá-la e rever as novidades.

Os recordes usam viagens calculadas pelo motor. A eficiência exige pelo menos duas viagens elegíveis de 10 km e 8 min, sem lacunas e com pelo menos 95% de cobertura energética. Comparam-se cargas de tipo estimado igual com os mesmos extremos de SOC e uma subida de pelo menos 20 pontos. A distância entre cargas é observada, sem extrapolar para 100%. Compara o odómetro com os segmentos registados e exige concordância dentro de 2 km ou 3%, o maior dos dois limites. Abrir um registo ajusta o filtro à sua data ou à do grupo manual que o contém.

A comparação mensal usa o mês civil anterior e distância por dia de condução. Exige dois meses fechados com evidência diária de condução ou imobilidade. Um registo num dia não garante telemetria contínua. A capacidade é uma estimativa móvel de três cargas qualificadas. Para comparar combustível, introduz L/100 km e preço por litro na moeda da tarifa. O cálculo subtrai ao combustível teórico a energia líquida de condução valorizada ao custo médio por kWh entregue à bateria. Exige cobertura diária, energia medida e preços completos numa só moeda. Não inclui despesas de propriedade.

## Proteger e recuperar

1. Conserva fora da aplicação a última cópia válida, os ZIP e os GPX. Se houver alterações abertas noutros separadores, exporta-as separadamente. Nunca limpes os dados do domínio partilhado.
2. Em caso de falha, usa a [recuperação de staging](https://josepinto1989.github.io/xpeng-analytics-staging/recovery.html) no mesmo perfil. Descarrega as versões atual e anterior para nomes diferentes. A página só lê a base de staging.
3. Abre uma cópia num perfil separado, sem persistência automática. Verifica veículo, datas, leituras, viagens, carga, percursos, custos e XOS. Se houver um SHA-256 externo, compara-o. Um índice antigo pode ser reconstruído a partir dos blocos verificados. Uma falha de integridade exige outra cópia válida.
4. Adiciona originais em falta apenas ao histórico do mesmo carro. Os RAW por si só não recuperam configurações manuais. Exporta para outro ficheiro, reabre e confirma os resultados antes de o adotares.
5. Para reverter a aplicação, repõe apenas no staging a árvore validada de 7a49d2c por novo commit, incluindo o workflow de staging. Aguarda Quality e Pages e verifica a versão publicada. Não faças reset à origem, não uses a RC2 nem guardes pela 2.8.

## English

Open a copy of your history and choose **Overview → Explore** for annual and monthly stories, records and data quality. The date range is independent of dashboard filters. Settings restores the daily story and reopens release news. PNGs exclude locations, exact dates, identifiers and costs. No manual migration is required. Drive is disabled in staging. Keep your original files and use [read-only recovery](https://josepinto1989.github.io/xpeng-analytics-staging/recovery.html) in the same profile to download both copies before attempting recovery. Never clear shared site storage.
