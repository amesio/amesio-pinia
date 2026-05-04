/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  Client,
  type ClientOptions,
  type Command,
  type CommandRequest,
} from '@amesio/typescript/v1';

/*
 * Module types
 */

/**
 * PrepareHeaders
 *
 * Callback invoked before every request to inject dynamic headers
 * (e.g. auth tokens). Return the headers to merge into the command.
 */
export type PrepareHeaders = () => Promise<Record<string, string>> | Record<string, string>;

/**
 * ClientConfig
 *
 * Extended options that include a `prepareHeaders` callback for
 * injecting dynamic headers (e.g. authentication tokens) per-request.
 */
export type ClientConfig = ClientOptions & {
  prepareHeaders?: PrepareHeaders;
};

/**
 * ClientError
 *
 * Error shape returned when an SDK request fails.
 */
export type ClientError = {
  statusCode: string;
  body?: unknown;
  headers?: Record<string, unknown>;
};

/**
 * ClientResult
 *
 * Result shape returned on successful SDK request.
 */
export type ClientResult<T = unknown> = {
  data: T;
  meta: {
    statusCode: unknown;
    headers: unknown;
  };
};

/*
 * Module variables
 */

let sharedClient: Client | null = null;
let sharedPrepareHeaders: PrepareHeaders | undefined;

/*
 * Module
 */

/**
 * configure
 *
 * Sets the SDK Client options and optional `prepareHeaders` callback
 * used by all Pinia stores. Must be called before any store actions
 * are triggered (e.g. in your app's entry point after `createPinia()`).
 *
 * @example
 * ```ts
 * import { configure } from '@amesio/pinia/v1';
 *
 * configure({
 *   endpoint: 'https://api.example.com',
 *   prepareHeaders: async () => ({
 *     authorization: `Bearer ${await getToken()}`,
 *   }),
 * });
 * ```
 *
 * @param options - Configuration options including endpoint, headers, and optional prepareHeaders callback
 */
export const configure = (options: ClientConfig): void => {
  const {
    prepareHeaders, ...clientOptions 
  } = options;

  sharedClient = new Client(clientOptions);
  sharedPrepareHeaders = prepareHeaders;
};

/**
 * getClient
 *
 * Returns the shared SDK Client instance. If `configure()` has not been
 * called, creates a default Client.
 *
 * @returns The shared Client instance
 */
export const getClient = (): Client => {
  return sharedClient ?? new Client();
};

/**
 * executeCommand
 *
 * Executes an SDK Command using the shared client and prepareHeaders callback.
 * Used internally by Pinia store actions.
 *
 * @param command - The SDK Command to execute
 * @returns The response data on success
 */
export const executeCommand = async <T = unknown>(
  command: Command<CommandRequest>
): Promise<ClientResult<T>> => {
  const client = sharedClient ?? new Client();

  if (sharedPrepareHeaders) {
    const headers = await sharedPrepareHeaders();

    command.input = {
      ...command.input,
      headers: {
        ...command.input.headers,
        ...headers,
      },
    };
  }

  const result = await client.send(command);

  if (result.success) {
    return {
      data: (result as unknown as Record<string, unknown>).body as T,
      meta: {
        statusCode: (result as unknown as Record<string, unknown>).statusCode,
        headers: (result as unknown as Record<string, unknown>).headers,
      },
    };
  }

  const error: ClientError = {
    statusCode: (result as unknown as Record<string, unknown>).statusCode as string,
    body: (result as unknown as Record<string, unknown>).body,
    headers: (result as unknown as Record<string, unknown>).headers as Record<string, unknown>,
  };

  throw error;
};
