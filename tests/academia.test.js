/* Academia: todo exercício tem movimento explicado e desenho, e as ilustrações existem. */
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { BASE } from "../src/academia-app/treinos.js";
import { ILUS } from "../src/academia-app/ilus.js";
import { FAM, PROPRIO, familia, desenho } from "../src/academia-app/movimentos.js";

const todos = [...new Set(Object.values(BASE).flatMap((m) => Object.values(m.niveis).flatMap((n) => n.dias.flatMap((d) => d.ex.map((e) => e[0])))))];

describe("academia", () => {
  it("só Academia e Calistenia, cada uma com os três níveis", () => {
    expect(Object.keys(BASE).join(",")).toBe("convencional,calistenia");
    Object.values(BASE).forEach((m) => expect(Object.keys(m.niveis).join(",")).toBe("iniciante,intermediario,avancado"));
  });
  it("o Iniciante da academia é A, B e C", () => {
    expect(BASE.convencional.niveis.iniciante.dias.map((d) => d.id).join("")).toBe("ABC");
  });
  it("todo exercício tem passo a passo, cuidado e séries", () => {
    for (const m of Object.values(BASE)) for (const n of Object.values(m.niveis)) for (const d of n.dias) for (const [nome, sr, de, mu] of d.ex) {
      const info = PROPRIO[nome] || FAM[familia(nome)];
      expect(info && info.passos.length >= 2, nome).toBe(true);
      expect(info.cuidado.length, nome).toBeGreaterThan(10);
      expect(sr && de && mu, nome).toBeTruthy();
    }
  });
  it("todo exercício tem ilustração ou desenho (início e fim)", () => {
    for (const nome of todos) {
      if (ILUS[nome]) continue;
      const [a, b] = desenho(familia(nome));
      expect(a.length > 200 && b.length > 200, nome).toBe(true);
    }
  });
  it("as ilustrações citadas existem em public/academia/ilus", () => {
    for (const id of new Set(Object.values(ILUS).map((v) => v.split(":")[0]))) for (const k of [1, 2]) {
      const arq = fileURLToPath(new URL(`../public/academia/ilus/${id}-${k}.png`, import.meta.url));
      expect(existsSync(arq), arq).toBe(true);
    }
  });
});

import { GRUPOS_ACADEMIA, GRUPOS_CASA, grupoDe } from "../src/academia-app/alternativas.js";
describe("outras opções", () => {
  it("todo exercício do plano tem outras opções do mesmo músculo", () => {
    for (const [k, m] of Object.entries(BASE)) for (const n of Object.values(m.niveis)) for (const d of n.dias) for (const [nome] of d.ex) {
      const g = grupoDe(nome, k);
      expect(!!g, nome).toBe(true);
      expect(g.ops.length, nome).toBeGreaterThan(2);
    }
  });
  it("toda opção tem movimento explicado e desenho", () => {
    for (const g of [...GRUPOS_ACADEMIA, ...GRUPOS_CASA]) for (const [nome, eq] of g.ops) {
      const info = PROPRIO[nome] || FAM[familia(nome)];
      expect(info && info.passos.length >= 2, nome).toBe(true);
      expect(eq.length, nome).toBeGreaterThan(2);
      if (!ILUS[nome]) expect(desenho(familia(nome))[0].length, nome).toBeGreaterThan(200);
    }
  });
});
