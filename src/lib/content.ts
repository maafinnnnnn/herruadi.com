import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** True if a summary is empty or still the unedited placeholder draft. */
export function isPlaceholderSummary(summary: string | undefined | null): boolean {
  return !summary || summary.trim().startsWith('PLACEHOLDER');
}

/** True when a post's hero image is really there (the CMS stores a path, not a check). */
export function heroFileExists(heroImage?: string): boolean {
  return Boolean(heroImage) && existsSync(join(process.cwd(), 'public', decodeURIComponent(heroImage ?? '')));
}
