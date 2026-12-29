// Recorte didático do catálogo com unidades fictícias e armazenamento em memória.
const assert = require("node:assert/strict");
const catalogo = [
  { id: "A", bairro: "Centro", quartos: 2, preco: 580000, publicado: true },
  { id: "B", bairro: "Centro", quartos: 3, preco: 790000, publicado: true },
  { id: "C", bairro: "Centro", quartos: 2, preco: 545000, publicado: false },
  { id: "D", bairro: "Bairro Sul", quartos: 2, preco: 530000, publicado: true }
];

function buscar({ bairro, quartos, teto }) {
  return catalogo.filter(item => item.publicado && item.bairro === bairro &&
      item.quartos === quartos && item.preco <= teto);
}

function selecionar(id, favoritos) {
  const item = catalogo.find(i => i.id === id && i.publicado);
  if (!item) throw new Error("Imóvel indisponível");
  favoritos.add(item.id);
  return { imovel: item.id, mensagem: `Tenho interesse no imóvel ${item.id} em ${item.bairro}.` };
}

const filtros = { bairro:"Centro", quartos:2, teto:580000 };
const ids = buscar(filtros).map(i => i.id);
assert.deepEqual(ids, ["A"]);
assert.deepEqual(buscar({...filtros, teto:579999}), []);
assert.deepEqual(buscar({...filtros, quartos:3}), []);
assert.equal(buscar({...filtros, quartos:3, teto:790000})[0].id, "B");
const favoritos = new Set();
selecionar("A", favoritos);
const interesse = selecionar("A", favoritos);
assert.equal(favoritos.size, 1);
assert.equal(interesse.imovel, "A");
assert.match(interesse.mensagem, /imóvel A em Centro/);
assert.throws(() => selecionar("C", favoritos), /indisponível/);
assert.throws(() => selecionar("X", favoritos), /indisponível/);
console.log("Disponíveis:", ids, "| Favoritos:", favoritos.size, "| Texto local:", interesse.mensagem);
