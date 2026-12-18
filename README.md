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
```

## Endpoints disponíveis

A URL base local é `http://localhost:3000/api`.

### 1. Listar locais salvos
* **Método:** `GET`
* **Rota:** `/locais`
* **Descrição:** Retorna todos os locais cadastrados no `db.json`, ordenados do mais recente para o mais antigo.

### 2. Cadastrar novo local
* **Método:** `POST`
* **Rota:** `/locais`
* **Descrição:** Salva um novo destino com os dados oficiais do IBGE.
* **Campos obrigatórios no corpo (JSON):** `titulo`, `objetivo`, `latitude`, `longitude` e `codigoIbge`.
* **Campos opcionais:** `bairro`, `municipio`, `uf`, `microrregiao`, `mesorregiao` e `regiaoImediata`.

### 3. Editar local existente
* **Método:** `PUT`
* **Rota:** `/locais/:id`
* **Descrição:** Atualiza os campos `titulo` e `objetivo` de um registro salvo pelo seu `id`.

### 4. Excluir local
* **Método:** `DELETE`
* **Rota:** `/locais/:id`
* **Descrição:** Remove um registro do `db.json` a partir do seu `id`.

## Como executar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/jlfelipe982/ibge-location-api.git](https://github.com/jlfelipe982/ibge-location-api.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd ibge-location-api
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   npm start
   ```

O servidor será iniciado em `http://localhost:3000`.

## Repositório relacionado

* Aplicativo mobile (React Native / Expo): https://github.com/jlfelipe982/ibge-location-app
