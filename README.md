# Gestão de Literatura Catujal Sul

Aplicação para gerir pedidos de livros, entregas mensais de publicações, territórios e publicadores. Funciona em Android, iPhone e PC e instala-se a partir do navegador.

## Usar

1. No GitHub: Settings > Pages > Deploy from a branch, e escolha o ramo e a pasta raiz.
2. Abra o endereço que o GitHub mostrar.
3. Android e PC: use Instalar no Chrome ou Edge. iPhone: Safari > Partilhar > Adicionar ao ecrã principal.

## Contas e dados

Os dados ficam numa base de dados Firebase (Cloud Firestore, na Europa) e cada pessoa entra com e-mail e palavra-passe. Quem cria conta só vê alguma coisa depois de o administrador aprovar.

- Administrador: tudo.
- Colaborador: regista e altera, não elimina.
- Só consulta: vê e não altera.
- Publicador: pede livros e território, e vê só o que é seu (publicações do mês, pedidos e território).

As permissões estão em `firestore.rules`. Se mudar esse ficheiro, publique-o também na consola do Firebase (Firestore > Regras).

A configuração do Firebase dentro de `index.html` é pública por natureza: identifica o projeto e não dá acesso aos dados.

Não guarde cópias de segurança (JSON) neste repositório: contêm nomes de pessoas.
