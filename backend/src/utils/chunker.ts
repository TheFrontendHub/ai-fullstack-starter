export function chunker<T>(text: string, maxLen: number = 800) {
    const chunks: string[] = [];
  let pos = 0;
  while (pos < text.length) {
    const slice = text.slice(pos, pos + maxLen);
    chunks.push(slice);
    pos += maxLen;
  }
  return chunks;
}

export function chunkText(text: string, maxWords = 250) {
  const words = text.split(/\s+/);
  const chunks = [];
  for (let i = 0; i < words.length; i += maxWords) {
    const chunk = words.slice(i, i + maxWords).join(" ");
    chunks.push(chunk);
  }
  return chunks;
}