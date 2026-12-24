import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { Button } from '@omnistore/ui';
import { createRemoteComponent } from '../src/host/federation/createRemoteComponent';

const Loaded = ({ name }: { name: string }) => <Text>{`Olá, ${name}`}</Text>;

function texts(tree: ReactTestRenderer.ReactTestRenderer) {
  return tree.root.findAllByType(Text).map((node) => node.props.children);
}

test('renderiza o módulo remoto e repassa as props', async () => {
  const Remote = createRemoteComponent('Loja', async () => Loaded);
  let tree!: ReactTestRenderer.ReactTestRenderer;

  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(<Remote name="Ana" />);
  });

  expect(texts(tree)).toEqual(['Olá, Ana']);
});

test('isola a falha do remote e recupera ao tentar novamente', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  const load = jest
    .fn()
    .mockRejectedValueOnce(new Error('servidor fora do ar'))
    .mockResolvedValueOnce(undefined)
    .mockResolvedValueOnce(Loaded);
  const Remote = createRemoteComponent<{ name: string }>('Loja', load);
  let tree!: ReactTestRenderer.ReactTestRenderer;

  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(<Remote name="Ana" />);
  });
  expect(JSON.stringify(tree.toJSON())).toContain('indisponível');

  const retry = () =>
    ReactTestRenderer.act(async () => {
      tree.root.findByType(Button).props.onPress();
    });

  // Segunda tentativa: o remote responde, mas sem o export esperado.
  await retry();
  expect(JSON.stringify(tree.toJSON())).toContain('indisponível');

  await retry();
  expect(load).toHaveBeenCalledTimes(3);
  expect(texts(tree)).toEqual(['Olá, Ana']);
  jest.restoreAllMocks();
});
