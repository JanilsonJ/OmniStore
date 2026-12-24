// Contratos dos módulos carregados em runtime. O TypeScript não verifica o que
// o remote publicado realmente expõe; por isso as props vêm de shared/types.
declare module 'omnistore_demo_remote/Demo' {
  const RemoteDemo: import('react').ComponentType;
  export default RemoteDemo;
}

declare module 'omnistore_loja/Module' {
  export const LojaModule: import('react').ComponentType<
    import('../../shared/types/modules').LojaModuleProps
  >;
}

declare module 'omnistore_fidelidade/Module' {
  export const FidelidadeModule: import('react').ComponentType<
    import('../../shared/types/modules').FidelidadeModuleProps
  >;
}

declare module 'omnistore_loja/HomeShelf' {
  export const HomeShelf: import('react').ComponentType<
    import('../../shared/types/modules').HomeShelfProps
  >;
}

declare module 'omnistore_fidelidade/PointsSummary' {
  export const PointsSummary: import('react').ComponentType<
    import('../../shared/types/modules').PointsSummaryProps
  >;
}
