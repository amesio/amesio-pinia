/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface UsersWhoamiInput {
  headers: Headers;
  params?: Params;
  query?: Query;
}

interface Headers {
  authorization: string;
  'x-user-agent'?: string;
  [property: string]: any;
}

interface Params {
}

interface Query {
}

