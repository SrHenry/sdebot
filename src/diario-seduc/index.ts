import type { __MACROS__ } from '@/common/types/global.MACROS';
import { run } from '@/diario-seduc/functions/run';
import { runWithQueue } from '@/diario-seduc/functions/runWithQueue';
import type { MemoryFile } from '@/diario-seduc/types/MemoryFile';

interface Runner {
  run(memory: MemoryFile): Promise<void>;
}

export const runners: Record<__MACROS__['mode'], Runner> = {
  normal: { run },
  queued: { run: mem => runWithQueue(mem) },
};
