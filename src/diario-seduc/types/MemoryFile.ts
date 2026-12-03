import type { MemoryFile as MemoryFileSchema, RawMemoryFile as RawMemoryFileSchema } from '@/diario-seduc/schemas/MemoryFile';

export type MemoryFile = GetTypeFromSchema<typeof MemoryFileSchema>;
export type RawMemoryFile = GetTypeFromSchema<typeof RawMemoryFileSchema>;
