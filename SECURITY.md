# Política de Segurança — Demerzel's Quant Space

## Como reportar um problema

Se você encontrar uma vulnerabilidade ou qualquer problema de segurança neste repositório, abra uma issue no GitHub descrevendo o problema — ou, se o problema envolver dados sensíveis, entre em contato com Adilson Rabelo Junior por um canal privado e não exponha os dados na issue.

Responderemos e corrigiremos o quanto antes.

## O que nunca deve estar neste repositório

Este é um corpus público e estático. **Nunca** publique aqui:

- senhas, chaves de API, tokens ou qualquer credencial;
- chaves privadas (SSH, GPG, certificados);
- dados pessoais sensíveis — seus ou de terceiros;
- qualquer arquivo listado no [.gitignore](.gitignore) (`.env*`, `*secret*`, `*.pem`, `*.key`, `id_rsa*`, entre outros).

## Se algo sensível for publicado por engano

1. Remova o conteúdo imediatamente (neste caso, a regra de "nada se deleta" não se aplica: segredos expostos devem ser removidos).
2. Considere a credencial exposta como comprometida e revogue-a na origem.
3. Registre a remoção no [CHANGELOG.md](CHANGELOG.md), sem reproduzir o conteúdo sensível.

## Escopo

Este repositório contém apenas arquivos estáticos (HTML, CSS, dados e documentos). Não há código executado em servidor, dependências de build nem coleta de dados de visitantes.
