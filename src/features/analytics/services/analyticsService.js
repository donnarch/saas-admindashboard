import {
  revenueData,
  usersData,
  conversionData,
  trafficData,
} from "@/data/analytics";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const analyticsService = {
  /**
   * Fetch revenue over time
   * Replace with: api.get('/analytics/revenue')
   */
  async getRevenue() {
    await delay(600);
    return revenueData;
  },

  /**
   * Fetch users over time
   * Replace with: api.get('/analytics/users')
   */
  async getUsers() {
    await delay(650);
    return usersData;
  },

  /**
   * Fetch conversion rate data
   * Replace with: api.get('/analytics/conversion')
   */
  async getConversion() {
    await delay(700);
    return conversionData;
  },

  /**
   * Fetch traffic sources
   * Replace with: api.get('/analytics/traffic')
   */
  async getTraffic() {
    await delay(550);
    return trafficData;
  },
};
