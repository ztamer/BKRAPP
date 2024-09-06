import { AnyAction } from 'redux-saga';

export type SagaPayload<V> = AnyAction & {
  payload: V;
};
