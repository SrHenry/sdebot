import { debug } from '@/common/functions/debug';
import { GlobalMacroValidator } from '@/common/validators/GlobalMacroValidator';
import { runners } from '@/diario-seduc';
import { parseRawMemory } from '@/diario-seduc/functions/mappers/parseRawMemory';

import { pipeline } from '@srhenry/type-utils/experimental';

function bootstrap() {
  GlobalMacroValidator.validateGlobalMacros({
    defaultMemory,
    mode,
    INTERVAL,
    CONSUMER_SLEEP_INTERVAL,
    RATE_LIMIT,
    CONCURRENCY,
  });

  debug('[main::File] >> MACROS validated successfully!');
  debug(
    `[main::File] >> Running in ${mode} mode with the following configuration:`,
    {
      INTERVAL,
      CONSUMER_SLEEP_INTERVAL,
      RATE_LIMIT,
      CONCURRENCY,
    },
  );
}

const workflow = () =>
  pipeline()
    .pipe(() => bootstrap())
    .pipe(() => parseRawMemory(defaultMemory))
    .pipe(runners[mode].run)
    .depipe();

workflow().catch(err => console.error('[main::File] Error:', { error: err }));
