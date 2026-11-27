# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Maria Eduarda Caetana da Silva
- Matricula: 1250119964.

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |

| `App.js` | Importação de um arquivo inexistente (`./src/screens/ProdutoScreen`), causando erro na compilação e impedindo o aplicativo de abrir. | Alterei o caminho do import para `./src/screens/DetalheScreen`. |


| `App.js` | O `<NavigationContainer>` não estava envolvido pelo `FavoritosProvider`, fazendo `useFavoritos()` retornar `null` ao abrir a lista e impedindo o funcionamento e salvamento dos favoritos. | Importei `FavoritosProvider` de `./src/context/FavoritosContext` e envolvi toda a árvore de navegação com `<FavoritosProvider>`. |


| `src/screens/ListaScreen.js` | A navegação para a tela de detalhes enviava `{ id: item.id }`, enquanto `DetalheScreen.js` esperava receber `{ produtoId }`, impedindo o carregamento do produto selecionado. | Alterei o parâmetro passado em `navigation.navigate('Detalhe', ...)` para `{ produtoId: item.id }`. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase:

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| | | | |
