/**
 * 云同步后端的统一接口。
 *
 * 四个后端（WebDAV / OneDrive / Google Drive / 百度网盘）差异都在鉴权与动词上，
 * 但「拉一份文档、推一份文档、条件写」这件事是共通的，所以编排层只认这个接口。
 *
 * 约定：所有方法失败都要抛 `SyncError`（带 `code`），编排层据此决定是重试、
 * 报错还是暂停同步——不要抛裸字符串，否则没法区分「锁被占」和「密码错了」。
 */
import type { DictPayload } from '../types';
import type { SyncDoc } from '../sync';

export type ProviderId = 'webdav' | 'baidu';

/** 明确的失败类型：编排层靠 code 决定行为 */
export type SyncErrorCode =
  | 'AUTH' // 凭据失效，需要用户重新填 / 重新授权
  | 'LOCKED' // 别的设备正在写
  | 'CONFLICT' // 条件写失败（ETag 不匹配 / 412）
  | 'NOT_FOUND' // 云端还没有文件
  | 'NETWORK' // 网络问题，可退避重试
  | 'SERVER' // 服务端错误（5xx / 解析失败）
  | 'CONFIG'; // 用户配置不完整

export class SyncError extends Error {
  code: SyncErrorCode;
  constructor(code: SyncErrorCode, message: string) {
    super(message);
    this.name = 'HeSyncError';
    this.code = code;
  }
}

export function isSyncError(e: unknown): e is SyncError {
  return e instanceof Error && e.name === 'HeSyncError';
}

export interface PullResult {
  doc: SyncDoc | null;
  /** 后端版本标记（WebDAV 用 last-modified + 长度，百度用 fs_id + 时间） */
  etag: string;
  updatedAt: number;
}

export interface PushResult {
  etag: string;
  updatedAt: number;
}

export interface RemoteProvider {
  id: ProviderId;
  label: string;
  /** 连之前要不要用户先填凭据 / 走授权 */
  needsAuth: boolean;
  /** 校验凭据是否可用（面板上的「测试连接」） */
  test(): Promise<{ ok: boolean; detail: string }>;
  /** 拉云端文档；没有文件返回 doc:null 而不是抛错 */
  pull(): Promise<PullResult>;
  /** 推文档；ifMatch 非空时做条件写，冲突抛 CONFLICT */
  push(doc: SyncDoc, ifMatch?: string): Promise<PushResult>;
  /** 删除云端的同步文件（「断开并清空云端」用） */
  remove(): Promise<void>;
  /**
   * 抢写锁。只有 WebDAV 需要（别的后端用 If-Match 条件写就够了）。
   * 拿不到锁抛 LOCKED，由编排层决定是延后重试还是报给用户。
   */
  lock?(device: string): Promise<void>;
  /** 放锁（尽力而为，失败不抛） */
  unlock?(): Promise<void>;

  /**
   * 拉云端词库（可选能力）。
   *
   * 为什么单独一个文件、不塞进 sync.json：词库是 2.76 MB 的只读数据，而 sync.json
   * 每次「改个开关」都要整体推。混在一起会让日常同步变成 3 MB 级上传。
   * 单独放 `<dir>/dict.json`，只在词库版本真的变了时才写一次。
   */
  pullDict?(): Promise<DictPayload | null>;
  /** 推云端词库（可选能力）。只有本地版本比云端新时才调用。 */
  pushDict?(dict: DictPayload): Promise<void>;
}

/** 云端词库文件名（与 sync.json 同目录） */
export const DICT_FILE_NAME = 'dict.json';

export const SYNC_FILE_NAME = 'sync.json';
export const SYNC_DIR_NAME = 'hitomi-enhancer';
