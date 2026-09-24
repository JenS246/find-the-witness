import { describe, expect, it } from "vitest";
import { cases, matchesCase, validateCases } from "./cases";

describe("case deck validation", () => {
  it("contains 12 handcrafted cases", () => {
    expect(cases).toHaveLength(12);
  });

  it("gives every case exactly one matching witness", () => {
    expect(validateCases()).toEqual(cases.map((item) => ({ id: item.id, matches: 1 })));
  });

  it("uses exactly three visible facts per witness", () => {
    for (const caseData of cases) {
      expect(caseData.clues).toHaveLength(3);
      expect(caseData.people).toHaveLength(9);
      for (const person of caseData.people) {
        expect(person.tags).toHaveLength(3);
        expect(Object.values(person.facts)).toEqual(person.tags);
      }
      expect(caseData.people.filter((person) => matchesCase(caseData, person))).toHaveLength(1);
    }
  });
});
