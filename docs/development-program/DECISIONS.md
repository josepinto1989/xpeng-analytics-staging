# Decisões · 2026-12-18

- Usar um clone independente de staging com um único remoto. A raiz é privada, technical-audit está na referência de produção e a cópia RC2 é antiga. Preservar as três.
- Produção 78c68b65299454827a3124386cc3e0a59769ad27 e staging ffd098ea39acc7bebb85008548b98f2942aa66aa têm árvores diferentes. Em web/src só diferem version.js e o texto e ligação para notas de produção de Motion.jsx. Restam versão do pacote, verificador de produção, workflow Pages e documentação. As correções de edição, seleção de tarifas e validação decimal já estão presentes. Não é necessário importar commits.
- O CHANGELOG geral do staging termina em 3.1.1. Usar a versão do código e o presente registo. O workflow publica apenas main de staging. Rever destino e revisão antes de qualquer publicação autorizada.
- Preservar o prefixo staging. e a base staging.xpeng-analytics-local. A origem partilhada exige validar também recuperação, recursos e caches. Usar perfis isolados. Consultar docs/STAGING.md.

## 3.1.3-A

- Reutilizar chargeCostFromMaps. O cálculo comum em charging-costs.js agrega sessões por moeda. Distinguir valores sem moeda e impedir a comparação com combustíveis sem uma moeda conhecida. O custo de condução continua a usar a energia líquida e o preço efetivo por kWh entregue à bateria.
- Os totais parciais mostram a cobertura. O custo por 100 exige distância positiva, preço para todas as sessões e um único grupo monetário. O PDF atribui o custo ao dia da sessão.
- O preço opcional do relatório simula todas as sessões pela energia da rede, incluindo gratuitas e manuais. O CSV do relatório identifica a simulação na origem e no nome do ficheiro. O CSV normal de cargas conserva os custos das sessões. O histórico e as permissões permanecem intactos.
