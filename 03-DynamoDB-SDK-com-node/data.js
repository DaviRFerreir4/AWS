// padrão de Single-Table Design para tabelas feitas utilizando Amazon DynamoDB, com a ideia de economizar RCUs, evitando criar vários GSIs e Indexes Locais para buscas na mesma tabela

const data = [
  {
    PK: 'USER#2',
    SK: 'PROFILE',
    email: 'john@test.com',
    name: 'John Doe',
  },
  {
    PK: 'PRODUCT',
    SK: 'DETAIL',
    name: 'Mouse',
    price: 99.89,
  },
  {
    PK: 'USER#1',
    SK: 'ORDER#100',
    status: 'Shipped',
    total: 250,
  },
  {
    PK: 'USER#1',
    SK: 'ORDER#101',
    status: 'Pending',
    total: 120,
  },
  {
    PK: 'USER#1',
    SK: 'PROFILE',
    email: 'davi@test.com',
    name: 'Davi',
  },
];
