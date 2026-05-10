import LZString from 'lz-string';
import { CardData } from './types';

export function encodeCard(data: CardData): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(data));
}

export function decodeCard(encoded: string): CardData | null {
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    return JSON.parse(json) as CardData;
  } catch {
    return null;
  }
}
