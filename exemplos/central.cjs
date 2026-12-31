// Modelo local com dados fictícios. Sem conexão com plataformas externas.
const { strict: assert } = require("node:assert");

function adaptar(origem, dados) {
  if (origem !== "planilha" && origem !== "formulario") throw new Error("Origem desconhecida");
  if (!dados || typeof dados !== "object") return null;
  if (origem === "planilha") {
    return { email: dados.Email, quartos: dados.Quartos };
  }
  if (Array.isArray(dados.campos) &&
      dados.campos.every(c => c && typeof c.nome === "string")) {
    const campos = Object.fromEntries(dados.campos.map(c => [c.nome, c.valor]));
    return { email: campos.email, quartos: campos.quartos };
  }
  return null;
}

function registrar(base, origem, dados) {
  const entrada = adaptar(origem, dados);
  if (typeof entrada?.email !== "string") return "revisar";
  const valor = entrada.quartos;
  if (typeof valor !== "number" &&
      !(typeof valor === "string" && /^\d+$/.test(valor.trim()))) return "revisar";
  const email = entrada.email.trim().toLowerCase();
  const quartos = Number(entrada.quartos);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !Number.isSafeInteger(quartos) || quartos < 1) return "revisar";
  const anterior = base.get(email);
  const origens = new Set(anterior?.origens);
  origens.add(origem);
  base.set(email, { quartos, origens });
  return anterior ? "atualizar" : "criar";
}

const base = new Map();
const id = "exemplo@example.org";
const linha = { Email: " EXEMPLO@example.org ", Quartos: "2" };
const formulario = {campos: [{nome:"email", valor:id}, {nome:"quartos", valor:3}]};

assert.equal(registrar(base, "planilha", linha), "criar");
assert.equal(base.get(id).quartos, 2);
assert.equal(base.size, 1);
assert.deepEqual([...base.get(id).origens], ["planilha"]);
assert.equal(registrar(base, "formulario", formulario), "atualizar");
assert.equal(base.get(id).quartos, 3);
assert.equal(base.size, 1);
assert.deepEqual(base.get(id).origens, new Set(["planilha", "formulario"]));
assert.equal(registrar(base, "formulario", formulario), "atualizar");
assert.deepEqual(base.get(id).origens, new Set(["planilha", "formulario"]));
assert.equal(base.size, 1);
assert.equal(base.get(id).quartos, 3);
assert.equal(registrar(base, "planilha", {Quartos:2}), "revisar");
for (const incompleto of [null, {}, {campos: [null]}, {campos: "inválido"}]) {
  assert.equal(registrar(base, "formulario", incompleto), "revisar");
}
for (const invalido of [null, {Email:[id], Quartos:1}, ...[true, [1], 1.5, 0, "1e3"].map(Quartos => ({Email:id, Quartos}))]) {
  assert.equal(registrar(base, "planilha", invalido), "revisar");
}
assert.equal(base.get(id).quartos, 3);
assert.equal(base.size, 1);
assert.deepEqual(base.get(id).origens, new Set(["planilha", "formulario"]));
assert.throws(() => registrar(base, "outra", {}), /Origem/);
console.log("1 contato | 2 origens | preferência atual: 3 quartos | nenhum envio externo");
