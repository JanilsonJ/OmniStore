export type ToastOptions = {
  message: string;
  /** No máximo uma ação; tocá-la fecha o toast. */
  action?: { label: string; onPress: () => void };
};

export type ActiveToast = ToastOptions & { id: number };

// Estado no módulo, sem Context. Só há "uma instância" se o host e os remotes
// usarem a mesma cópia do pacote: cada cópia teria a sua própria fila.
let current: ActiveToast | null = null;
let lastId = 0;
const listeners = new Set<() => void>();

function publish(next: ActiveToast | null) {
  current = next;
  listeners.forEach(listener => listener());
}

export const toast = {
  /** Exibe um toast no `<FeedbackHost />`, substituindo o atual. */
  show(options: ToastOptions): void {
    lastId += 1;
    publish({ ...options, id: lastId });
  },
  /** Remove o toast atual, por exemplo quando a tela de origem deixa de existir. */
  clear(): void {
    publish(null);
  },
};

/** Lado de leitura, usado só pelo FeedbackHost. */
export const toastStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: () => current,
  /** O id impede que um timer ou toque antigo feche o toast que veio depois. */
  dismiss(id: number) {
    if (current?.id === id) publish(null);
  },
};
