import { mockUsers } from "@/data/users";
import { PAGE_SIZE_DEFAULT } from "@/constants";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const userService = {
  /**
   * Fetch paginated + filtered users
   * Replace with: api.get('/users', { params: filters })
   */
  async getUsers(filters = {}) {
    await delay(700);

    const {
      search = "",
      role = "",
      status = "",
      page = 1,
      pageSize = PAGE_SIZE_DEFAULT,
    } = filters;

    let results = [...mockUsers];

    if (search) {
      const q = search.toLowerCase();
      results = results.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
      );
    }

    if (role) results = results.filter((u) => u.role === role);
    if (status) results = results.filter((u) => u.status === status);

    const total = results.length;
    const totalPages = Math.ceil(total / pageSize);
    const data = results.slice((page - 1) * pageSize, page * pageSize);

    return { data, total, page, pageSize, totalPages };
  },

  /**
   * Delete a user by id
   * Replace with: api.delete(`/users/${id}`)
   */
  async deleteUser(id) {
    await delay(600);
    return { success: true, id };
  },

  /**
   * Update user role
   * Replace with: api.patch(`/users/${id}`, { role })
   */
  async updateRole(id, role) {
    await delay(500);
    return { success: true, id, role };
  },
};
