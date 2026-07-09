import { randomInt } from "node:crypto";

const LOWER = "abcdefghijkmnopqrstuvwxyz";
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";
const SYMBOLS = "!@#$%*-_";
const ALL = `${LOWER}${UPPER}${DIGITS}${SYMBOLS}`;

function pick(source: string) {
  return source[randomInt(source.length)];
}

export function generateTemporaryPassword(length = 14) {
  const required = [pick(LOWER), pick(UPPER), pick(DIGITS), pick(SYMBOLS)];
  const remaining = Array.from({ length: Math.max(0, length - required.length) }, () =>
    pick(ALL),
  );
  const characters = [...required, ...remaining];

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(index + 1);
    [characters[index], characters[swapIndex]] = [
      characters[swapIndex],
      characters[index],
    ];
  }

  return characters.join("");
}
