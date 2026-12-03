import type { IWorker } from '@/common/types/IWorker';
import type { Context } from '@/diario-seduc/types/Context';

export interface IConsumer extends IWorker<Context> {
  execute(): Promise<Response[]>;
}
