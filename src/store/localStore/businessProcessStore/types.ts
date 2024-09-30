export type UpdateProccessVariablesPayload = {
  taskId: string;
  processInstanceId: string;
  variables: Record<string, any>;
};
