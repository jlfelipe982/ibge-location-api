# IBGE Location API

API REST desenvolvida em Node.js e Express para persistência de locais geográficos marcados no aplicativo mobile `ibge-location-app`, armazenando coordenadas GPS, objetivos do usuário e dados territoriais oficiais obtidos na API de Localidades do IBGE.

## Tecnologias utilizadas

* Node.js
* Express
* File System (`fs`) com persistência local em arquivo JSON (`src/data/db.json`)

## Estrutura do projeto

```text
ibge-location-api/
├── src/
│   ├── data/
│   │   └── db.json
│   ├── routes/
│   │   └── locaisRoutes.js
│   └── server.js
├── .gitignore
├── package.json
└── package-lock.json
