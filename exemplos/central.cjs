// Modelo local com dados fictícios. Sem conexão com plataformas externas.
const { strict: assert } = require("node:assert");

function adaptar(origem, dados) {
  if (origem === "planilha") {
    return { email: dados.Email, quartos: dados.Quartos };
  }
  if (origem === "formulario") {
    const campos = Object.fromEntries(dados.campos.map(c => [c.nome, c.valor]));
    return { email: campos.email, quartos: campos.quartos };
  }
  throw new Error("Origem desconhecida");
}

function registrar(base, origem, dados) {
  const entrada = adaptar(origem, dados);
  const email = String(entrada.email ?? "").trim().toLowerCase();
  const quartos = Number(entrada.quartos);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !Number.isInteger(quartos) || quartos < 1) return "revisar";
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
assert.equal(registrar(base, "formulario", formulario), "atualizar");
assert.equal(base.get(id).quartos, 3);
assert.equal(registrar(base, "formulario", formulario), "atualizar");
assert.equal(base.get(id).origens.size, 2);
assert.equal(registrar(base, "planilha", {Quartos:2}), "revisar");
assert.equal(base.size, 1);
assert.throws(() => registrar(base, "outra", {}), /Origem/);
console.log("1 contato | 2 origens | preferência atual: 3 quartos | nenhum envio externo");
