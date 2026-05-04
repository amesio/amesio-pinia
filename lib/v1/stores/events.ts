/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { ref } from 'vue';
import { defineStore } from 'pinia';
import {
  EventsCreateEventCommand,
  EventsCreateEventInviteCommand,
} from '@amesio/typescript/v1';
import {
 
  executeCommand, 
  type ClientError, 
} from '../client';
import { type EventsCreateEventInput } from '../types/events-create-event/input';
import { type EventsCreateEventOutput } from '../types/events-create-event/output';
import { type EventsCreateEventInviteInput } from '../types/events-create-event-invite/input';
import { type EventsCreateEventInviteOutput } from '../types/events-create-event-invite/output';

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

  const eventsCreateEventLoading = ref(false);
  const eventsCreateEventError = ref<ClientError | null>(null);

  /**
   * eventsCreateEvent
   *
   * Create a new calendar event
   *
   * @param input - Request input parameters
   * @returns The response data or success indicator
   */
  const eventsCreateEvent = async (input: Omit<EventsCreateEventInput, 'headers'> & { headers?: EventsCreateEventInput['headers'] }): Promise<EventsCreateEventOutput['body'] | null> => {
    eventsCreateEventLoading.value = true;
    eventsCreateEventError.value = null;

    try {
      const result = await executeCommand<EventsCreateEventOutput['body']>(new EventsCreateEventCommand(input as EventsCreateEventInput));
      return result.data;
    } catch (error) {
      eventsCreateEventError.value = error as ClientError;
      return null;
    } finally {
      eventsCreateEventLoading.value = false;
    }
  };

  const eventsCreateEventInviteLoading = ref(false);
  const eventsCreateEventInviteError = ref<ClientError | null>(null);

  /**
   * eventsCreateEventInvite
   *
   * Invite a user to an event
   *
   * @param input - Request input parameters
   * @returns The response data or success indicator
   */
  const eventsCreateEventInvite = async (input: Omit<EventsCreateEventInviteInput, 'headers'> & { headers?: EventsCreateEventInviteInput['headers'] }): Promise<EventsCreateEventInviteOutput['body'] | null> => {
    eventsCreateEventInviteLoading.value = true;
    eventsCreateEventInviteError.value = null;

    try {
      const result = await executeCommand<EventsCreateEventInviteOutput['body']>(new EventsCreateEventInviteCommand(input as EventsCreateEventInviteInput));
      return result.data;
    } catch (error) {
      eventsCreateEventInviteError.value = error as ClientError;
      return null;
    } finally {
      eventsCreateEventInviteLoading.value = false;
    }
  };

  return {
    eventsCreateEvent,
    eventsCreateEventLoading,
    eventsCreateEventError,
    eventsCreateEventInvite,
    eventsCreateEventInviteLoading,
    eventsCreateEventInviteError,
  };
});
