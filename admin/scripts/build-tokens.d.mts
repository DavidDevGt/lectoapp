export const REPO_ROOT: string;
export function readSource(): Record<string, unknown>;
export function buildOutputs(doc: Record<string, unknown>): Array<{ path: string; content: string }>;
