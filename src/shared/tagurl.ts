/**
 * slug → hitomi 画廊列表页 URL。
 *
 * 为什么不能直接拼 `/tag/<slug>-all.html`：面板三栏里存的是**裸 slug**（用户从页面拾取或
 * 手输），而站点的命名空间是硬性的 —— 逐条实测（Edge 156，数 `.gallery-content > div`）：
 *
 *   /tag/full%20color-all.html          25 张  裸名 tag 正常
 *   /tag/male%3Agaping-all.html         25 张  带命名空间正常
 *   /tag/ahegao-all.html                 0 张  ahegao 实际是 female:ahegao
 *   /tag/female%3Aahegao-all.html       25 张
 *   /tag/sigma-all.html                  0 张  sigma 是画师
 *   /artist/sigma-all.html              25 张
 *   /tag/parody%3Atouhou%20project-all.html  0 张  parody 在站点上叫 series
 *   /series/touhou%20project-all.html    25 张
 *
 * 所以必须先归一命名空间。数据来源就用现成的离线词库：`EhtagCache.map` 里同时存了
 * 全 slug（`female:wormhole`）与裸名（`wormhole`）两种 key，拿裸 slug 去试
 * `<ns>:<slug>` 是否存在即可反查出命名空间，**零新增请求**。
 */

/** 命名空间 → 站点路径段。站点的 `/tag/` 同时承载性别命名空间（female:x 也在 /tag/ 下），
 *  唯一例外是 parody：词库叫 parody，站点的路径叫 series。 */
const NS_PATH: Record<string, string> = {
  female: 'tag',
  male: 'tag',
  mixed: 'tag',
  other: 'tag',
  language: 'tag',
  type: 'tag',
  parody: 'series',
  series: 'series',
  artist: 'artist',
  group: 'group',
  circle: 'group',
  character: 'character',
};

/** 同一个裸名在多个命名空间下都存在时的裁决顺序：性别标签最常见，其次作品/角色/画师。 */
const NS_ORDER = ['female', 'male', 'mixed', 'other', 'language', 'type', 'parody', 'character', 'artist', 'group'];

/**
 * 词库命名空间 → 面板 kind 名。
 *
 * 关键：**female / male / mixed / other / language / type 全部归到 `tag`**。
 * 面板的「标签」这一类本来就包含性别标签与语言/类型 —— 它们在站点上都挂在 `/tag/` 下
 * （`/tag/female%3Aahegao-all.html`）。不归过来的话，用户最常加的 `female:*` 会被判成
 * 未知类别，从「默认只铺标签组」的视图里消失（实测就是这条把「点页面标签加入喜好」断言打挂的）。
 */
function normalizeKind(ns: string): string {
  if (ns === 'parody' || ns === 'series') return 'series';
  if (ns === 'circle' || ns === 'group') return 'group';
  if (ns === 'artist' || ns === 'character') return ns;
  // female / male / mixed / other / language / type / cosplayer / location / reclass / rows
  return 'tag';
}

/**
 * slug → 它属于哪一类（给面板三栏分组用）。
 *
 * 与 `tagUrl` 共用同一份命名空间归一：能拼出 `/artist/…` 的 slug，分组时就该落在「画师」里。
 * 返回的面板 kind 名与 `collectPageTags` 同口径：tag / artist / series / character /
 * group / type / language。
 */
export function kindOfTag(slug: string, map: Record<string, string> | null): string {
  const raw = (slug ?? '').trim();
  if (!raw) return 'tag';
  const parts = splitNs(raw);
  if (parts) return normalizeKind(parts.ns);
  if (map) {
    for (const cand of NS_ORDER) {
      if (map[`${cand}:${raw.toLowerCase()}`] !== undefined) return normalizeKind(cand);
    }
  }
  return 'tag';
}

/** `female:wormhole` → `{ ns: 'female', name: 'wormhole' }`；无命名空间时返回 null */
function splitNs(slug: string): { ns: string; name: string } | null {
  const i = slug.indexOf(':');
  if (i <= 0 || i >= slug.length - 1) return null;
  return { ns: slug.slice(0, i).toLowerCase(), name: slug.slice(i + 1) };
}

/**
 * 把 slug 归一到站点能认的路径。
 *
 * @param slug 面板里的裸 slug 或带命名空间的 slug
 * @param map  词库的 `map`（`EhtagCache.map`）；没有词库时传 null，裸名一律回落 /tag/
 */
export function tagUrl(slug: string, map: Record<string, string> | null): string {
  const raw = (slug ?? '').trim();
  if (!raw) return '';

  const parts = splitNs(raw);
  let ns: string;
  let name: string;
  if (parts) {
    ns = parts.ns;
    name = parts.name;
  } else {
    name = raw;
    // 裸名：在词库里找 `<ns>:<name>` 命中的命名空间
    let found = '';
    if (map) {
      for (const cand of NS_ORDER) {
        if (map[`${cand}:${name.toLowerCase()}`] !== undefined) {
          found = cand;
          break;
        }
      }
    }
    ns = found || 'tag';
  }

  const seg = NS_PATH[ns] ?? 'tag';
  // 站点只认 female: 与 male: 这两个前缀（实测 alltags 页 423 个 /tag/ 链接里，
  // 带前缀的只有 male:31 + female:34，其余 358 个都是裸名）。
  //   /tag/female%3Aahegao-all.html → 25 张；/tag/ahegao-all.html → 0 张
  //   /tag/other%3Afull%20color-all.html → 0 张；/tag/full%20color-all.html → 25 张
  // 所以 mixed / other / language / type 一律走裸名。
  // 而 /series/、/artist/、/group/、/character/ 的路径段本身已经表达了命名空间，也不加前缀。
  const prefixed = seg === 'tag' && (ns === 'female' || ns === 'male');
  const path = prefixed ? `${ns}:${name}` : name;
  return `/${seg}/${encodeURIComponent(path)}-all.html`;
}
