/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { ref } from 'vue';
import { defineStore } from 'pinia';
import {
  ClientV1UsersWhoamiCommand,
} from '@amesio/typescript/v1';
import { executeCommand, type ClientError } from '../client';
import { type ClientV1UsersWhoamiInput } from '../types/client-v1-users-whoami/input';
import { type ClientV1UsersWhoamiOutput } from '../types/client-v1-users-whoami/output';

/*
 * Module
 */

/**
 * useUsersStore
 *
 * Pinia store for the `users` resource.
 * Provides reactive state, loading indicators, and error tracking for each endpoint.
 */
export const useUsersStore = defineStore('amesio-users', () => {

  const clientV1UsersWhoamiData = ref<ClientV1UsersWhoamiOutput['body'] | null>(null);
  const clientV1UsersWhoamiLoading = ref(false);
  const clientV1UsersWhoamiError = ref<ClientError | null>(null);

  /**
   * clientV1UsersWhoami
   *
   * Get the authenticated user identity
   *
   * @param input - Request input parameters
   * @returns The response data
   */
  const clientV1UsersWhoami = async (input: Omit<ClientV1UsersWhoamiInput, 'headers'> & { headers?: ClientV1UsersWhoamiInput['headers'] }): Promise<ClientV1UsersWhoamiOutput['body'] | null> => {
    clientV1UsersWhoamiLoading.value = true;
    clientV1UsersWhoamiError.value = null;

    try {
      const result = await executeCommand<ClientV1UsersWhoamiOutput['body']>(new ClientV1UsersWhoamiCommand(input as ClientV1UsersWhoamiInput));
      clientV1UsersWhoamiData.value = result.data;
      return result.data;
    } catch (error) {
      clientV1UsersWhoamiError.value = error as ClientError;
      return null;
    } finally {
      clientV1UsersWhoamiLoading.value = false;
    }
  };

  return {
    clientV1UsersWhoami,
    clientV1UsersWhoamiData,
    clientV1UsersWhoamiLoading,
    clientV1UsersWhoamiError,
  };
});
