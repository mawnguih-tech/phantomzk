export function generateHash(length = 32) {
  const chars = "abcdef0123456789";
  let hash = "";
  for (let i = 0; i < length; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}
