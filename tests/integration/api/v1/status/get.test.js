test("GET to /api/v1/status should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  expect(response.status).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
  expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

  expect(responseBody.dependencies.database.version).toEqual("16.0");

  expect(responseBody.dependencies.database.max_connections).toEqual(100);

  expect(responseBody.dependencies.database.opened_connections).toEqual(1);
  // Em ambiente de desenvolvimento o valor 1 nesse teste é importante. Diferente de rodar o projeto em ambiente de produção onde um valor >= 1 deva ser esperado nesse teste, em ambiente de produção o valor 1 deve ser o testado pois caso, seja maior podem estar ocorrendo vazamento de conexões com o banco, ou conexões não fechadas.
});
