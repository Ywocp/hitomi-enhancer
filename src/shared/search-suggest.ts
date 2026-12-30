import { normalizeKnownTagLabel, normalizeTagKey, sanitizeText } from './ehtag';
import type { EhtagCache } from './types';

export interface TagSuggestion {
  /** Search syntax accepted by the site, including a namespace when known. */
  value: string;
  label: string;
}

interface IndexedTag extends TagSuggestion {
  labels: string[];
  namespace: string;
}

const HAN = /[\u3400-\u9fff\uf900-\ufaff\u{20000}-\u{2fa1f}]/u;
const REFUSAL = /(?:无法|不能|不便)(?:为你|为您|继续)?(?:提供|协助|翻译|回答|处理)|(?:抱歉|对不起)[，,！!。 ]|敏感(?:内容|主题)|请遵守|\b(?:i (?:can(?:not|'t)|am unable to)|sorry[,!]|as an ai)\b/iu;
const NS: Record<string, string> = {
  female: 'female', male: 'male', mixed: 'tag', other: 'tag', tag: 'tag',
  parody: 'series', series: 'series', character: 'character', artist: 'artist',
  group: 'group', circle: 'group', language: 'language', type: 'type',
};

function cleanLabel(raw: unknown, name: string, ns?: string): string {
  if (typeof raw !== 'string') return '';
  const label = normalizeKnownTagLabel(name, ns, sanitizeText(raw).trim());
  if (!label || Array.from(label).length > 36 || /[\r\n。！？!?；;]/u.test(label) || REFUSAL.test(label) || !HAN.test(label)) return '';
  return label;
}

function splitKey(raw: string): { name: string; namespace: string; sourceNs?: string } | null {
  const key = normalizeTagKey(raw);
  if (!key || key.length > 256 || /[\r\n|]/.test(key)) return null;
  const pos = key.indexOf(':');
  if (pos < 0) return { name: key, namespace: '' };
  const sourceNs = key.slice(0, pos);
  const namespace = Object.hasOwn(NS, sourceNs) ? NS[sourceNs] : '';
  const name = key.slice(pos + 1).trim();
  if (!namespace || !name || name.includes(':')) return null;
  return { name, namespace, sourceNs };
}

function mapOf(cache: EhtagCache | null | undefined): Record<string, string> {
  return cache?.map && typeof cache.map === 'object' && !Array.isArray(cache.map) ? cache.map : {};
}

/** Match ehtagLookup's precedence without treating inherited properties as dictionary entries. */
function lookupOwn(cache: EhtagCache | null | undefined, name: string, ns?: string): string | undefined {
  const map = mapOf(cache);
  const full = ns ? `${ns}:${name}` : '';
  const key = full && Object.hasOwn(map, full) ? full : name;
  if (!Object.hasOwn(map, key)) return undefined;
  const raw: unknown = map[key];
  if (typeof raw !== 'string') return undefined;
  const label = normalizeKnownTagLabel(name, ns, sanitizeText(raw));
  return normalizeTagKey(label) === name ? undefined : label;
}

function cacheRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

/** Build once per storage revision. Dictionary keys retain their own namespace. */
export function buildTagSuggestionIndex(
  local: EhtagCache | null | undefined,
  bundled: EhtagCache | null | undefined,
  automatic: unknown,
  general: unknown,
): IndexedTag[] {
  const localMap = mapOf(local);
  const bundledMap = mapOf(bundled);
  const known = new Map<string, Map<string, { namespace: string; sourceNs?: string }>>();
  for (const map of [localMap, bundledMap]) {
    for (const key of Object.keys(map)) {
      const parsed = splitKey(key);
      if (!parsed) continue;
      let variants = known.get(parsed.name);
      if (!variants) known.set(parsed.name, variants = new Map());
      // The raw key is a bare fallback, not evidence that the site uses a namespace.
      const id = parsed.sourceNs ?? '';
      if (!variants.has(id)) variants.set(id, { namespace: parsed.namespace, sourceNs: parsed.sourceNs });
    }
  }

  const byValue = new Map<string, IndexedTag>();
  const ensure = (name: string, namespace: string): IndexedTag => {
    const value = (namespace ? `${namespace}:` : '') + name.replace(/\s+/g, '_');
    let entry = byValue.get(value);
    if (!entry) {
      entry = { value, label: '', labels: [], namespace };
      byValue.set(value, entry);
    }
    return entry;
  };
  const addLabel = (entry: IndexedTag, label: string): void => {
    if (!label || entry.labels.includes(label)) return;
    entry.labels.push(label);
    if (!entry.label) entry.label = label;
  };

  for (const [name, variants] of known) {
    const qualified = [...variants.values()].filter((v) => v.sourceNs);
    const choices = qualified.length ? qualified : [...variants.values()];
    for (const variant of choices) {
      const label = cleanLabel(
        lookupOwn(local, name, variant.sourceNs) || lookupOwn(bundled, name, variant.sourceNs),
        name,
        variant.sourceNs,
      );
      if (label) addLabel(ensure(name, variant.namespace), label);
    }
  }

  // tagAuto is tag-only; translateCache also contains titles, so use its entries only
  // when their source is already known as a tag in a dictionary or tagAuto.
  const auto = cacheRecord(automatic);
  const generalCache = cacheRecord(general);
  const autoNames = new Set<string>();
  for (const key of Object.keys(auto)) {
    const match = /^(zh-Hans|zh-Hant)\|(.+)$/i.exec(key);
    const parsed = match ? splitKey(match[2]) : null;
    if (parsed) autoNames.add(parsed.name);
  }
  const addCache = (source: Record<string, unknown>, isGeneral: boolean): void => {
    for (const [key, raw] of Object.entries(source)) {
      const match = /^(zh-Hans|zh-Hant)\|(.+)$/i.exec(key);
      const parsed = match ? splitKey(match[2]) : null;
      if (!match || !parsed || (isGeneral && !known.has(parsed.name) && !autoNames.has(parsed.name))) continue;
      const label = cleanLabel(raw, parsed.name, parsed.sourceNs);
      if (!label) continue;
      const variants = known.get(parsed.name);
      const qualified = variants ? [...variants.values()].filter((v) => v.sourceNs) : [];
      const choices = parsed.sourceNs ? [parsed] : qualified.length ? qualified : [{ namespace: '' }];
      for (const choice of choices) {
        const namespace = choice.namespace;
        const value = (namespace ? `${namespace}:` : '') + parsed.name.replace(/\s+/g, '_');
        const existing = byValue.get(value);
        // The simplified dictionary overrides stale automatic/general translations.
        if (match[1].toLowerCase() === 'zh-hans' && existing?.labels.length) continue;
        addLabel(existing ?? ensure(parsed.name, namespace), label);
      }
    }
  };
  addCache(auto, false);
  addCache(generalCache, true);
  return [...byValue.values()].filter((entry) => entry.labels.length)
    .sort((a, b) => a.value.localeCompare(b.value, 'en'));
}

/** Exact translations first, then prefixes, then substring matches; bounded output. */
export function findTagSuggestions(index: IndexedTag[], keyword: string, namespace = '', limit = 20): TagSuggestion[] {
  const term = keyword.normalize('NFKC').trim().toLowerCase();
  const ns = namespace.toLowerCase();
  if (!term || term.length > 128 || !HAN.test(term) || (ns && !Object.values(NS).includes(ns))) return [];
  const exact: TagSuggestion[] = [];
  const prefix: TagSuggestion[] = [];
  const contains: TagSuggestion[] = [];
  const cap = Math.max(1, Math.min(30, limit));
  for (const entry of index) {
    if (ns && entry.namespace !== ns) continue;
    let rank = 3;
    let label = entry.label;
    for (const candidate of entry.labels) {
      const norm = candidate.normalize('NFKC').toLowerCase();
      const next = norm === term ? 0 : norm.startsWith(term) ? 1 : norm.includes(term) ? 2 : 3;
      if (next < rank) { rank = next; label = candidate; }
      if (rank === 0) break;
    }
    const bucket = rank === 0 ? exact : rank === 1 ? prefix : rank === 2 ? contains : null;
    if (bucket && bucket.length < cap) bucket.push({ value: entry.value, label });
  }
  return [...exact, ...prefix, ...contains].slice(0, cap);
}
