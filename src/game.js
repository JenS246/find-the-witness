import { cases } from "./data/cases";

export const STORAGE_KEY = "find-the-witness-completed";

export function chooseCase(completedIds = [], currentId, random = Math.random) {
  const completed = new Set(completedIds);
  let available = cases.filter((item) => !completed.has(item.id) && item.id !== currentId);

  if (available.length === 0) {
    available = cases.filter((item) => item.id !== currentId);
  }

  return available[Math.floor(random() * available.length)] || cases[0];
}

export function shuffledPeople(people, random = Math.random) {
  return [...people]
    .map((item) => ({ item, order: random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}
