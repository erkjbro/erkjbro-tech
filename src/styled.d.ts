import 'styled-components';

import type { THEMES } from '@/components/ui/styled-context/constants';

type Theme = (typeof THEMES)['light'];

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends Theme {}
}
