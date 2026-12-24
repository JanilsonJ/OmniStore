import React from 'react';
import { FidelidadeModuleProps } from '../../shared/types/modules';
import { FidelidadeNavigator } from './navigation/FidelidadeNavigator';

export function FidelidadeModule(props: FidelidadeModuleProps) {
  return <FidelidadeNavigator {...props} />;
}
