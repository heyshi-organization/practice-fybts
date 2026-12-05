/**
 * ドメインモデル: リポジトリ作成要求(Provisioning Request)。
 * ここは外部ライブラリに依存しない純粋な型定義。
 */

// 型定義のために必要な変数を定義しているところ
// as constをつけることで、この配列内のどれかを変数の型として定義し、それ以外は認めないということになる
export const REQUEST_STATUSES = ['PENDING', 'PROCESSING', 'SUCCEEDED', 'FAILED'] as const;
export const VISIBILITIES = ['public', 'private'] as const;
export const OWNER_TYPES = ['user', 'organization'] as const;

// TODO(ex01): docs/exercises/01-typescript-types.md の仕様に従って型を定義する。
// 下の any は「まだ型を書いていない」ことを示す暫定の目印。定義したら any を消すこと。

//　実際に型を定義しているところ
// typeofは、既存の変数から型を取得するためにつかう
// [number]を追加することで、配列の要素のいずれかを型として取得できる、ということになり、なければ配列そのものが型になる
export type RequestStatus = (typeof REQUEST_STATUSES)[number];
export type Visibility = (typeof VISIBILITIES)[number];
export type OwnerType = (typeof OWNER_TYPES)[number];

export interface RepositorySpec {
  readonly owner: string;
  readonly ownerType: OwnerType;
  readonly name: string;
  readonly description: string | null;
  readonly visibility: Visibility;
  readonly autoInit: boolean;
  readonly topics: readonly string[];
}

export interface GitHubRepositoryInfo {
  readonly id: number;
  readonly fullName: string;
  readonly htmlUrl: string;
  readonly createdAt: string;
}

export type RequestError = {
  readonly code: string;
  readonly message: string;
}

export interface RequestBase {
  readonly id: string;
  readonly idempotencyKey: string;
  readonly requestHash: string;
  readonly spec: RepositorySpec;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type RepositoryRequest = 
  | (RequestBase & { readonly status: `PENDING` })
  | (RequestBase & { readonly status: `PROCESSING`; readonly startedAt: string; })
  | (RequestBase & { 
      readonly status: `SUCCEEDED`;
      readonly startedAt: string;
      readonly finishedAt: string;
      readonly repository: GitHubRepositoryInfo;
      readonly warnings: readonly string[];
    })
  | (RequestBase & { 
      readonly status: `FAILED`;
      readonly startedAt: string;
      readonly finishedAt: string;
      readonly error: RequestError;
    })