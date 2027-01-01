export function isValidOptionalEmail(value: string): boolean {
  const email = value.trim();
  return email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidOptionalWebUrl(value: string): boolean {
  const address = value.trim();
  if (!address) return true;
  if (/\s/.test(address)) return false;
  try {
    const url = new URL(/^https?:\/\//i.test(address) ? address : `https://${address}`);
    return (url.protocol === "http:" || url.protocol === "https:") && url.hostname.includes(".");
  } catch {
    return false;
  }
}
