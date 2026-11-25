/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { ref } from 'vue';
import { defineStore } from 'pinia';
import {
  ClientV1EventsCreateEventCommand,
  ClientV1EventsCreateEventInviteCommand,
} from '@amesio/typescript/v1';
import { executeCommand, type ClientError } from '../client';
import { type ClientV1EventsCreateEventInput } from '../types/client-v1-events-create-event/input';
import { type ClientV1EventsCreateEventOutput } from '../types/client-v1-events-create-event/output';
import { type ClientV1EventsCreateEventInviteInput } from '../types/client-v1-events-create-event-invite/input';
import { type ClientV1EventsCreateEventInviteOutput } from '../types/client-v1-events-create-event-invite/output';

/*
 * Module
 */

/**
 * useEventsStore
 *
 * Pinia store for the `events` resource.
 * Provides reactive state, loading indicators, and error tracking for each endpoint.
 */
export const useEventsStore = defineStore('amesio-events', () => {

  const clientV1EventsCreateEventLoading = ref(false);
  const clientV1EventsCreateEventError = ref<ClientError | null>(null);

  /**
   * clientV1EventsCreateEvent
   *
   * Create a new calendar event
   *
   * @param input - Request input parameters
   * @returns The response data or success indicator
   */
  const clientV1EventsCreateEvent = async (input: Omit<ClientV1EventsCreateEventInput, 'headers'> & { headers?: ClientV1EventsCreateEventInput['headers'] }): Promise<ClientV1EventsCreateEventOutput['body'] | null> => {
    clientV1EventsCreateEventLoading.value = true;
    clientV1EventsCreateEventError.value = null;

    try {
      const result = await executeCommand<ClientV1EventsCreateEventOutput['body']>(new ClientV1EventsCreateEventCommand(input as ClientV1EventsCreateEventInput));
      return result.data;
    } catch (error) {
      clientV1EventsCreateEventError.value = error as ClientError;
      return null;
    } finally {
      clientV1EventsCreateEventLoading.value = false;
    }
  };

  const clientV1EventsCreateEventInviteLoading = ref(false);
  const clientV1EventsCreateEventInviteError = ref<ClientError | null>(null);

  /**
   * clientV1EventsCreateEventInvite
   *
   * Invite a user to an event
   *
   * @param input - Request input parameters
   * @returns The response data or success indicator
   */
  const clientV1EventsCreateEventInvite = async (input: Omit<ClientV1EventsCreateEventInviteInput, 'headers'> & { headers?: ClientV1EventsCreateEventInviteInput['headers'] }): Promise<ClientV1EventsCreateEventInviteOutput['body'] | null> => {
    clientV1EventsCreateEventInviteLoading.value = true;
    clientV1EventsCreateEventInviteError.value = null;

    try {
      const result = await executeCommand<ClientV1EventsCreateEventInviteOutput['body']>(new ClientV1EventsCreateEventInviteCommand(input as ClientV1EventsCreateEventInviteInput));
      return result.data;
    } catch (error) {
      clientV1EventsCreateEventInviteError.value = error as ClientError;
      return null;
    } finally {
      clientV1EventsCreateEventInviteLoading.value = false;
    }
  };

  return {
    clientV1EventsCreateEvent,
    clientV1EventsCreateEventLoading,
    clientV1EventsCreateEventError,
    clientV1EventsCreateEventInvite,
    clientV1EventsCreateEventInviteLoading,
    clientV1EventsCreateEventInviteError,
  };
});
