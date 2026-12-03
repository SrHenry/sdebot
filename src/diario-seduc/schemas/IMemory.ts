import { replaceSchemaTree } from '@/common/functions/replaceSchemaTree';
import { StringArrayRecord } from '@/common/schemas/StringArrayRecord';
import { MemoryFile } from '@/diario-seduc/schemas/MemoryFile';

export const Memory = () =>
  replaceSchemaTree(MemoryFile(), {
    conteudos: StringArrayRecord(),
  });
