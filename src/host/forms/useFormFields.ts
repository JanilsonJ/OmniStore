import { createRef, RefObject, useState } from 'react';
import type { TextInputInstance } from 'react-native';

export type FormErrors<Field extends string> = Partial<Record<Field, string>>;

type Options<Field extends string> = {
  /** Na ordem da tela: o foco vai para o primeiro com erro. */
  fields: readonly Field[];
  validate: (values: Record<Field, string>) => FormErrors<Field>;
  /** Chamado quando o usuário muda qualquer campo. */
  onEdit: () => void;
};

/** Valores, erros e foco de um formulário de textos. Valida só no envio. */
export function useFormFields<Field extends string>({
  fields,
  validate,
  onEdit,
}: Options<Field>) {
  const [values, setValues] = useState(
    () =>
      Object.fromEntries(fields.map(field => [field, ''])) as Record<
        Field,
        string
      >,
  );
  const [errors, setErrors] = useState<FormErrors<Field>>({});
  const [attempt, setAttempt] = useState(0);
  // Uma ref por campo, criada uma vez. Um callback novo a cada render faria o
  // TextInput soltar e prender a ref, e nesse processo ele perde o foco.
  const [inputs] = useState(
    () =>
      Object.fromEntries(
        fields.map(field => [field, createRef<TextInputInstance>()]),
      ) as Record<Field, RefObject<TextInputInstance | null>>,
  );

  /** Props que ligam um `TextField` ao campo. */
  const bind = (field: Field) => ({
    ref: inputs[field],
    value: values[field],
    error: errors[field],
    attempt,
    onChangeText: (value: string) => {
      onEdit();
      setValues(current => ({ ...current, [field]: value }));
      // O aviso some ao corrigir; o campo é conferido de novo no envio.
      setErrors(current => ({ ...current, [field]: undefined }));
    },
  });

  const focus = (field: Field) => inputs[field].current?.focus();

  const submit = (onValid: (valid: Record<Field, string>) => void) => {
    const found = validate(values);
    setErrors(found);
    const invalid = fields.find(field => found[field]);

    if (invalid) {
      setAttempt(current => current + 1);
      focus(invalid);
      return;
    }
    onValid(values);
  };

  /** Preenche por código, como no botão da conta de demonstração. */
  const fill = (next: Record<Field, string>) => {
    onEdit();
    setValues(next);
    setErrors({});
  };

  return { bind, focus, submit, fill };
}
