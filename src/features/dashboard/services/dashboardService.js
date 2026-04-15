import { mockStats, mockActivity, revenueData } from "@/data/analytics";

// ─── Simulate network delay ───────────────────────────────────────────────
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// ─── Service ──────────────────────────────────────────────────────────────
export const dashboardService = {
  /**
   * Fetch dashboard stat cards
   * Replace with: api.get('/dashboard/stats')
   */
  async getStats() {
    await delay(600);
    return mockStats;
  },

  /**
   * Fetch recent activity feed
   * Replace with: api.get('/dashboard/activity')
   */
  async getActivity() {
    await delay(800);
    return mockActivity;
  },

  /**
   * Fetch revenue chart data
   * Replace with: api.get('/dashboard/revenue')
   */
  async getRevenue() {
    await delay(700);
    return revenueData;
  },
};
