# Decisões · 2026-12-18

- Usar um clone independente de staging com um único remoto. A raiz é privada, technical-audit está na referência de produção e a cópia RC2 é antiga. Preservar as três.
- Produção 78c68b65299454827a3124386cc3e0a59769ad27 e staging ffd098ea39acc7bebb85008548b98f2942aa66aa têm árvores diferentes. Em web/src só diferem version.js e o texto e ligação para notas de produção de Motion.jsx. Restam versão do pacote, verificador de produção, workflow Pages e documentação. As correções de edição, seleção de tarifas e validação decimal já estão presentes. Não é necessário importar commits.
- O CHANGELOG geral do staging termina em 3.1.1. Usar a versão do código e o presente registo. O workflow publica apenas main de staging. Rever destino e revisão antes de qualquer publicação autorizada.
- Preservar o prefixo staging. e a base staging.xpeng-analytics-local. A origem partilhada exige validar também recuperação, recursos e caches. Usar perfis isolados. Consultar docs/STAGING.md.
