export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.prompt('Clipboard unavailable. Select and copy this text manually.', text);
    return false;
  }
}
