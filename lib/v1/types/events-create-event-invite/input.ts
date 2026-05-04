/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface EventsCreateEventInviteInput {
  body?: Body;
  headers: Headers;
  params: Params;
  query?: Query;
}

interface Body {
  inviteeEmail?: string;
  inviteeUserId?: string;
  role?: Role;
}

type Role = 'admin' | 'member' | 'viewer';

interface Headers {
  authorization: string;
  'content-type'?: string;
  'x-user-agent'?: string;
  [property: string]: any;
}

interface Params {
  eventId: string;
}

interface Query {
}

