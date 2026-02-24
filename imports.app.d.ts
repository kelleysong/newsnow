export {}
declare global {
  const $: typeof import('clsx')['clsx']
  const Author: typeof import('/private/tmp/newsnow/shared/consts')['Author']
  const Homepage: typeof import('/private/tmp/newsnow/shared/consts')['Homepage']
  const Interval: typeof import('/private/tmp/newsnow/shared/consts')['Interval']
  const TTL: typeof import('/private/tmp/newsnow/shared/consts')['TTL']
  const Timer: typeof import('/private/tmp/newsnow/src/utils/index')['Timer']
  const Version: typeof import('/private/tmp/newsnow/shared/consts')['Version']
  const atom: typeof import('jotai')['atom']
  const atomWithStorage: typeof import('jotai/utils')['atomWithStorage']
  const cacheSources: typeof import('/private/tmp/newsnow/src/utils/data')['cacheSources']
  const columns: typeof import('/private/tmp/newsnow/shared/metadata')['columns']
  const currentColumnIDAtom: typeof import('/private/tmp/newsnow/src/atoms/index')['currentColumnIDAtom']
  const currentSourcesAtom: typeof import('/private/tmp/newsnow/src/atoms/index')['currentSourcesAtom']
  const delay: typeof import('/private/tmp/newsnow/shared/utils')['delay']
  const fixedColumnIds: typeof import('/private/tmp/newsnow/shared/metadata')['fixedColumnIds']
  const focusSourcesAtom: typeof import('/private/tmp/newsnow/src/atoms/index')['focusSourcesAtom']
  const genSources: typeof import('/private/tmp/newsnow/shared/pre-sources')['genSources']
  const goToTopAtom: typeof import('/private/tmp/newsnow/src/atoms/index')['goToTopAtom']
  const hiddenColumns: typeof import('/private/tmp/newsnow/shared/metadata')['hiddenColumns']
  const isPageReload: typeof import('/private/tmp/newsnow/src/hooks/useOnReload')['isPageReload']
  const isiOS: typeof import('/private/tmp/newsnow/src/utils/index')['isiOS']
  const metadata: typeof import('/private/tmp/newsnow/shared/metadata')['metadata']
  const myFetch: typeof import('/private/tmp/newsnow/src/utils/index')['myFetch']
  const originSources: typeof import('/private/tmp/newsnow/shared/pre-sources')['originSources']
  const preprocessMetadata: typeof import('/private/tmp/newsnow/src/atoms/primitiveMetadataAtom')['preprocessMetadata']
  const primitiveMetadataAtom: typeof import('/private/tmp/newsnow/src/atoms/primitiveMetadataAtom')['primitiveMetadataAtom']
  const projectDir: typeof import('/private/tmp/newsnow/shared/dir')['projectDir']
  const randomItem: typeof import('/private/tmp/newsnow/shared/utils')['randomItem']
  const randomUUID: typeof import('/private/tmp/newsnow/shared/utils')['randomUUID']
  const refetchSources: typeof import('/private/tmp/newsnow/src/utils/data')['refetchSources']
  const relativeTime: typeof import('/private/tmp/newsnow/shared/utils')['relativeTime']
  const safeParseString: typeof import('/private/tmp/newsnow/src/utils/index')['safeParseString']
  const sources: typeof import('/private/tmp/newsnow/shared/sources')['default']
  const toastAtom: typeof import('/private/tmp/newsnow/src/hooks/useToast')['toastAtom']
  const typeSafeObjectEntries: typeof import('/private/tmp/newsnow/shared/type.util')['typeSafeObjectEntries']
  const typeSafeObjectFromEntries: typeof import('/private/tmp/newsnow/shared/type.util')['typeSafeObjectFromEntries']
  const typeSafeObjectValues: typeof import('/private/tmp/newsnow/shared/type.util')['typeSafeObjectValues']
  const useAtom: typeof import('jotai')['useAtom']
  const useAtomValue: typeof import('jotai')['useAtomValue']
  const useCallback: typeof import('react')['useCallback']
  const useContext: typeof import('react')['useContext']
  const useDark: typeof import('/private/tmp/newsnow/src/hooks/useDark')['useDark']
  const useEffect: typeof import('react')['useEffect']
  const useEntireQuery: typeof import('/private/tmp/newsnow/src/hooks/query')['useEntireQuery']
  const useFocus: typeof import('/private/tmp/newsnow/src/hooks/useFocus')['useFocus']
  const useFocusWith: typeof import('/private/tmp/newsnow/src/hooks/useFocus')['useFocusWith']
  const useLogin: typeof import('/private/tmp/newsnow/src/hooks/useLogin')['useLogin']
  const useMemo: typeof import('react')['useMemo']
  const useOnReload: typeof import('/private/tmp/newsnow/src/hooks/useOnReload')['useOnReload']
  const usePWA: typeof import('/private/tmp/newsnow/src/hooks/usePWA')['usePWA']
  const useReducer: typeof import('react')['useReducer']
  const useRef: typeof import('react')['useRef']
  const useRefetch: typeof import('/private/tmp/newsnow/src/hooks/useRefetch')['useRefetch']
  const useRelativeTime: typeof import('/private/tmp/newsnow/src/hooks/useRelativeTime')['useRelativeTime']
  const useSearchBar: typeof import('/private/tmp/newsnow/src/hooks/useSearch')['useSearchBar']
  const useSetAtom: typeof import('jotai')['useSetAtom']
  const useState: typeof import('react')['useState']
  const useSync: typeof import('/private/tmp/newsnow/src/hooks/useSync')['useSync']
  const useToast: typeof import('/private/tmp/newsnow/src/hooks/useToast')['useToast']
  const useUpdateQuery: typeof import('/private/tmp/newsnow/src/hooks/query')['useUpdateQuery']
  const verifyPrimitiveMetadata: typeof import('/private/tmp/newsnow/shared/verify')['verifyPrimitiveMetadata']
}
// for type re-export
declare global {
  // @ts-ignore
  export type { OmitNever, UnionToIntersection, MaybePromise } from '/private/tmp/newsnow/shared/type.util'
  import('/private/tmp/newsnow/shared/type.util')
  // @ts-ignore
  export type { Color, SourceID, AllSourceID, ColumnID, Metadata, PrimitiveMetadata, FixedColumnID, HiddenColumnID, OriginSource, Source, Column, NewsItem, SourceResponse } from '/private/tmp/newsnow/shared/types'
  import('/private/tmp/newsnow/shared/types')
  // @ts-ignore
  export type { Timer } from '/private/tmp/newsnow/src/utils/index'
  import('/private/tmp/newsnow/src/utils/index')
  // @ts-ignore
  export type { Update, ToastItem } from '/private/tmp/newsnow/src/atoms/types'
  import('/private/tmp/newsnow/src/atoms/types')
}