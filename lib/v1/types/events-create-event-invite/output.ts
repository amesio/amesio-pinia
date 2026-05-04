/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the Created response status. */
export interface EventsCreateEventInviteOutput {
  body: Body;
  headers: Headers;
  statusCode: '201';
  statusName: 'Created';
}

/**
 *
 */
export interface Body {
  createdAt: number;
  eventId: string;
  id: string;
  invitedBy: string;
  inviteeEmail: null | string;
  inviteeUserId: null | string;
  method: string;
  role: string;
  status: string;
}

/**
 *
 */
export interface Headers {
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-User-Agent';
  'Access-Control-Allow-Methods': 'OPTIONS, GET, POST, PUT, PATCH, DELETE';
  'Access-Control-Allow-Origin': '*';
  'Cache-Control'?: string;
  'Content-Security-Policy': 'default-src \'none\'';
  'Content-Type': string;
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload';
  Vary: 'Accept-Encoding';
  'X-Content-Type-Options': 'nosniff';
  'X-Frame-Options': 'DENY';
  'X-Operation-Id': string;
  'X-Powered-By': 'amesio.com';
  'X-Request-Id': string;
  'X-XSS-Protection': '1; mode=block';
}

