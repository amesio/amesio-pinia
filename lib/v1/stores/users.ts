/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { ref } from 'vue';
import { defineStore } from 'pinia';
import { UsersWhoamiCommand } from '@amesio/typescript/v1';
import {
 
  executeCommand, 
  type ClientError, 
} from '../client';
import { type UsersWhoamiInput } from '../types/users-whoami/input';
import { type UsersWhoamiOutput } from '../types/users-whoami/output';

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

  const usersWhoamiData = ref<UsersWhoamiOutput['body'] | null>(null);
  const usersWhoamiLoading = ref(false);
  const usersWhoamiError = ref<ClientError | null>(null);

  /**
   * usersWhoami
   *
   * Get the authenticated user identity
   *
   * @param input - Request input parameters
   * @returns The response data
   */
  const usersWhoami = async (input: Omit<UsersWhoamiInput, 'headers'> & { headers?: UsersWhoamiInput['headers'] }): Promise<UsersWhoamiOutput['body'] | null> => {
    usersWhoamiLoading.value = true;
    usersWhoamiError.value = null;

    try {
      const result = await executeCommand<UsersWhoamiOutput['body']>(new UsersWhoamiCommand(input as UsersWhoamiInput));
      usersWhoamiData.value = result.data;
      return result.data;
    } catch (error) {
      usersWhoamiError.value = error as ClientError;
      return null;
    } finally {
      usersWhoamiLoading.value = false;
    }
  };

  return {
    usersWhoami,
    usersWhoamiData,
    usersWhoamiLoading,
    usersWhoamiError,
  };
});
