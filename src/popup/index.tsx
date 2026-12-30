// 工具栏面板（`popup.html`）。
// 为什么总开关必须搬到这里：manifest 一旦写了 `action.default_popup`，`chrome.action.onClicked` **就永远不会触发**（Chromium 的硬规则，不是取舍）。
import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { loadSettings, normalizeSettings, saveSettings } from '../shared/settings';
import { watchTheme } from '../shared/theme';
import { CHANNEL, DEFAULT_SETTINGS, TOOLBAR_TOGGLES, type Settings } from '../shared/types';

/** popup 里能看到的「当前页」信息；没有 hitomi 标签时为 null */
interface TabInfo {
  id?: number;
  url: string;
  isHitomi: boolean;
}

function isHitomiUrl(u: string): boolean {
  return /^https?:\/\/([a-z0-9-]+\.)*hitomi\.la(\/|$)/i.test(u);
}

function Switch({ on }: { on: boolean }) {
  return <span class={on ? 'sw on' : 'sw'} aria-hidden="true" />;
}

function Section({ title }: { title: string }) {
  return <div class="sec">{title}</div>;
}

export function App() {
  const [s, setS] = useState<Settings>(structuredClone(DEFAULT_SETTINGS));
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<TabInfo>({ url: '', isHitomi: false });
  const [busy, setBusy] = useState('');

  useEffect(() => {
    let mounted = true;
    let revision = 0;
    const onChanged = (changes: Record<string, chrome.storage.StorageChange>, area: string) => {
      if (area !== 'local' || !changes.settings) return;
      revision++;
      setS(normalizeSettings(changes.settings.newValue));
    };
    chrome.storage.onChanged.addListener(onChanged);
    const startRevision = revision;
    void (async () => {
      const cur = await loadSettings();
      if (!mounted) return;
      if (revision === startRevision) setS(cur);
      setReady(true);
      try {
        const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
        const url = active?.url ?? '';
        if (mounted) setTab({ id: active?.id, url, isHitomi: isHitomiUrl(url) });
      } catch {
        /* 拿不到标签信息不影响开关 */
      }
    })();
    return () => {
      mounted = false;
      chrome.storage.onChanged.removeListener(onChanged);
    };
  }, []);

  useEffect(() => {
    const theme = s.enabled ? s.ui.theme : { ...s.ui.theme, mode: 'light' as const };
    const watcher = watchTheme(theme, (dark) => document.documentElement.classList.toggle('he-dark', dark));
    return () => watcher.dispose();
  }, [s.enabled, s.ui.theme.mode, s.ui.theme.start, s.ui.theme.end]);

  // 写设置。走 saveSettings（整对象写回 monaco settings 键）而不是 `patch`：content 侧的 `storage.onChanged` 只认 `changes.settings`，
  // 整对象写回能保证它一定收到一次，也就一定重跑 runAll() / teardownExtension()。
  async function commit(next: Settings) {
    const clean = normalizeSettings(next);
    setS(clean);
    setBusy('saving');
    try {
      await saveSettings(clean);
      // 总开关与广告拦截会改图标 badge / DNR 规则，SW 侧靠 storage.onChanged 自己处理，
      // 这里只把「用户点了」这件事回报给 UI（badge 的刷新由 SW 负责）。
    } finally {
      setBusy('');
    }
  }

  function toggleMaster() {
    void commit({ ...s, enabled: !s.enabled });
  }

  function toggleQuick(id: string) {
    const t = TOOLBAR_TOGGLES.find((x) => x.id === id);
    if (!t) return;
    void commit(t.set(s, !t.get(s)));
  }

  async function openOptions() {
    // 与设置面板走同一条消息（见 background 的 openOptions）：popup 自己调 openOptionsPage() 在解压加载的
    // 扩展里也可能静默失败，由 SW 用 tabs.create 打开才一定看得见。popup 会被浏览器自动关掉。
    const r = (await chrome.runtime
      .sendMessage({ type: `${CHANNEL}:open-options` })
      .catch(() => ({ ok: false }))) as { ok?: boolean };
    if (!r?.ok) await chrome.runtime.openOptionsPage().catch(() => undefined);
    window.close();
  }

  async function openPanelOnPage() {
    if (!tab.id || !tab.isHitomi) return;
    // 页内侧栏的开合归 content 侧管：那边监听这个键，收到就 togglePanel()
    await chrome.storage.local.set({ 'ui:openPanelAt': Date.now() });
    window.close();
  }

  const quickIds = s.toolbar.quick.filter((id) => TOOLBAR_TOGGLES.some((t) => t.id === id));
  const quickToggles = quickIds.map((id) => TOOLBAR_TOGGLES.find((t) => t.id === id)!);

  return (
    <div class={`pop${s.ui.showHints ? '' : ' no-hints'}`}>
      <button class={s.enabled ? 'master on' : 'master'} onClick={toggleMaster} title="总开关：关闭后页面上所有注入物都会被撤掉">
        <span class="dot" />
        <span class="txt">
          <span class="t1">{s.enabled ? '已开启' : '已关闭'}</span>
          <span class="t2">{s.enabled ? '页面增强生效中' : '页面上不注入任何东西'}</span>
        </span>
        <span class="sw-wrap">
          <Switch on={s.enabled} />
        </span>
      </button>

      {!s.enabled ? (
        <div class="warn">总开关关闭时不注入 ui、不翻译、不拦截广告；这里的开关改动会在重新开启后生效。</div>
      ) : null}

      <Section title="常用" />
      {quickToggles.length === 0 ? (
        <div class="hint">「不常用功能」清单为空，可在设置页重新勾选。</div>
      ) : (
        quickToggles.map((t) => (
          <button class="row" key={t.id} title={t.hint} onClick={() => toggleQuick(t.id)} disabled={busy !== ''}>
            <span class="txt">
              <span class="t1">{t.label}</span>
              <span class="t2 hint-desc">{t.hint}</span>
            </span>
            <Switch on={t.get(s)} />
          </button>
        ))
      )}

      <Section title="站点 → hitomi 桥接" />
      <button class="row" title="在 dlsite / fanza 作品页显示 hitomi 索引跳转" onClick={() => void commit({ ...s, bridge: { ...s.bridge, enabled: !s.bridge.enabled } })}>
        <span class="txt">
          <span class="t1">索引桥接</span>
          <span class="t2">日文社团名 → hitomi romaji 索引</span>
        </span>
        <Switch on={s.bridge.enabled} />
      </button>

      {s.bridge.enabled ? (
        <>
          <div class="hint hint-desc">注入位置</div>
          <div class="seg">
            <button
              class={s.bridge.inject === 'detail' ? 'on' : ''}
              title="只在作品页注入（社团名只在作品页有，准确率最高）"
              onClick={() => void commit({ ...s, bridge: { ...s.bridge, inject: 'detail' } })}
            >
              仅作品页
            </button>
            <button
              class={s.bridge.inject === 'detailList' ? 'on' : ''}
              title="列表页也注入，但列表页没有社团名，只能按作品名模糊解析"
              onClick={() => void commit({ ...s, bridge: { ...s.bridge, inject: 'detailList' } })}
            >
              作品页 + 列表
            </button>
          </div>

          <div class="hint hint-desc">解析出唯一结果时</div>
          <div class="seg">
            <button
              class={s.bridge.autoJump ? 'on' : ''}
              title="直接跳到 hitomi 的索引页"
              onClick={() => void commit({ ...s, bridge: { ...s.bridge, autoJump: true } })}
            >
              直接跳
            </button>
            <button
              class={!s.bridge.autoJump ? 'on' : ''}
              title="列出候选让用户点（跳错到别人的作品更糟）"
              onClick={() => void commit({ ...s, bridge: { ...s.bridge, autoJump: false } })}
            >
              列候选
            </button>
          </div>

          <div class="hint hint-desc">跳转时的语言视图</div>
          <div class="seg">
            <button
              class={s.bridge.language === 'chinese' ? 'on' : ''}
              title="对齐 index-chinese 视图"
              onClick={() => void commit({ ...s, bridge: { ...s.bridge, language: 'chinese' } })}
            >
              中文
            </button>
            <button
              class={s.bridge.language === 'all' ? 'on' : ''}
              title="结果更全，但会混入其它语种"
              onClick={() => void commit({ ...s, bridge: { ...s.bridge, language: 'all' } })}
            >
              全部语种
            </button>
          </div>
        </>
      ) : null}

      <div class="foot">
        <button class={tab.isHitomi ? 'btn primary' : 'btn'} onClick={() => void openPanelOnPage()} disabled={!tab.isHitomi}>
          {tab.isHitomi ? '在页面上打开设置面板' : '当前标签不是 hitomi'}
        </button>
        <button class="btn" onClick={() => void openOptions()}>
          打开设置页（云同步 / 高级）
        </button>
      </div>

      {ready ? null : <div class="hint">读取配置中…</div>}
    </div>
  );
}

render(<App />, document.getElementById('root')!);
