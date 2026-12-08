export function safeExternalHref(value: string | undefined) {
  if (!value || !/^https:\/\/[^/]/i.test(value) || /[\s\\\p{Cc}]/u.test(value)) {
    return undefined;
  }

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return undefined;
  }
}
