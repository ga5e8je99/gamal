// Titles arrive as "Name – one-line subtitle". The cover shows the name in
// serif with its last word in accent italic, and the subtitle under it.
export function splitTitle(title = "") {
  const name = title.split(" – ")[0].trim();
  const words = name.split(" ");
  if (words.length < 2) return [name, ""];
  const last = words.pop();
  return [words.join(" "), last];
}

export function subtitleOf(title = "") {
  const parts = title.split(" – ");
  return parts.length > 1 ? parts.slice(1).join(" – ") : "";
}
