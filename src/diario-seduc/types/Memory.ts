import type { Memory as MemorySchema } from '@/diario-seduc/schemas/IMemory';

export type Memory = GetTypeFromSchema<typeof MemorySchema>;
