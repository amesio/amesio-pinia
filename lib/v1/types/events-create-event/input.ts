/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface EventsCreateEventInput {
  body: Body;
  headers: Headers;
  params?: Params;
  query?: Query;
}

interface Body {
  description?: string;
  endAt: Date;
  eventMode: EventMode;
  location?: string;
  maxParticipants?: number;
  slug?: string;
  startAt: Date;
  timezone: string;
  title: string;
  visibility: Visibility;
}

type EventMode = 'standard' | 'travel';

type Visibility = 'public' | 'private' | 'invite_only';

interface Headers {
  authorization: string;
  'content-type'?: string;
  'x-user-agent'?: string;
  [property: string]: any;
}

interface Params {
}

interface Query {
}

