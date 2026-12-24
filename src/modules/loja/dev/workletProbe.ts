/**
 * Evidência do estudo de federação: um worklet escrito na Loja roda na thread de
 * UI mesmo quando ela vem de um remote. Remover quando a Loja tiver código de
 * gesto de verdade (fase 4).
 */
import {
  getCurrentThreadId,
  getRuntimeKind,
  isWorkletRuntime,
  RuntimeKind,
  scheduleOnRN,
  scheduleOnUI,
} from 'react-native-worklets';

let hasRun = false;

function report(
  runtime: RuntimeKind,
  ranAsWorklet: boolean,
  uiThreadId: string,
  jsThreadId: string,
) {
  console.log(
    `[Loja worklet] runtime=${RuntimeKind[runtime]} worklet=${ranAsWorklet} ` +
      `uiThread=${uiThreadId} jsThread=${jsThreadId}`,
  );
}

/** Executa a sonda uma única vez, só em desenvolvimento. */
export function runWorkletProbe(): void {
  if (!__DEV__ || hasRun) return;
  hasRun = true;

  const jsThreadId = getCurrentThreadId();

  scheduleOnUI(() => {
    'worklet';
    scheduleOnRN(
      report,
      getRuntimeKind(),
      isWorkletRuntime(),
      getCurrentThreadId(),
      jsThreadId,
    );
  });
}
