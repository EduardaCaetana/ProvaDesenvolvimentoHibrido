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

- **ID do projeto (Project ID):** `prova-mariaeduarda-devhibrido`

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |


| `src/services/sessao.js` | O token de sessão estava sendo salvo em texto puro no `AsyncStorage` (exposto no `Local Storage` do navegador). | Dados sensíveis de autenticação ficam acessíveis sem criptografia, permitindo sequestro de sessão por scripts maliciosos (XSS) ou acesso local. | Substituí o `AsyncStorage` por `expo-secure-store` nos dispositivos móveis (`Platform.OS !== 'web'`) e armazenamento apenas em memória na web, evitando gravação no `Local Storage`. |


| `src/screens/DetalheScreen.js` | O `setInterval` criado dentro do `useEffect` não possuía função de limpeza (`clearInterval`) ao desmontar a tela. | Vazamento de memória e acúmulo de múltiplos temporizadores ativos em segundo plano a cada visita à tela, gerando requisições desnecessárias à API. | Armazenei a referência do temporizador em `const intervalo = setInterval(...)` e adicionei `return () => clearInterval(intervalo);` no cleanup do `useEffect`. |
