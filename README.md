# @amesio/pinia

Official Amesio Pinia integration for Vue.js applications.

📖 **[Documentation](https://amesio.com/documentation/integrations/pinia)**

## Quick Start

```typescript
import { useUsersStore } from '@amesio/pinia/v1';

const usersStore = useUsersStore();
const user = await usersStore.usersWhoami({ headers: { authorization: 'Bearer <token>' } });
```

For full usage and API reference, see the [documentation](https://amesio.com/documentation/integrations/pinia).

## License

[Apache 2.0](./LICENSE)
