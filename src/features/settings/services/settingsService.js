const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const settingsService = {
  /**
   * Save profile settings
   * Replace with: api.patch('/settings/profile', data)
   */
  async saveProfile(data) {
    await delay(800);
    return { success: true, data };
  },

  /**
   * Save notification preferences
   * Replace with: api.patch('/settings/notifications', prefs)
   */
  async saveNotifications(prefs) {
    await delay(600);
    return { success: true, prefs };
  },

  /**
   * Update password
   * Replace with: api.post('/settings/password', payload)
   */
  async updatePassword(payload) {
    await delay(900);
    if (!payload.current || !payload.next) {
      throw new Error("Both current and new password are required.");
    }
    return { success: true };
  },
};
