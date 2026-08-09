import { pathToFileURL } from 'node:url';

/** 現在のモジュールがCLIから直接実行されたかを判定します。 */
export function isMain(moduleUrl: string): boolean {
  const entryPath = process.argv[1];
  return entryPath !== undefined && moduleUrl === pathToFileURL(entryPath).href;
}
