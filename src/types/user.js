/**
 * @typedef {'admin' | 'editor' | 'viewer'} UserRole
 */

/**
 * @typedef {'active' | 'inactive' | 'pending'} UserStatus
 */

/**
 * @typedef {Object} User
 * @property {string}      id         - Unique user identifier
 * @property {string}      name       - Full display name
 * @property {string}      email      - Email address
 * @property {string}      avatar     - Two-letter initials (e.g. "AM")
 * @property {UserRole}    role       - User permission level
 * @property {UserStatus}  status     - Account status
 * @property {string}      joinedAt   - ISO 8601 date string
 * @property {string|null} lastSeen   - ISO 8601 date string or null
 */

/**
 * @typedef {Object} PaginatedUsers
 * @property {User[]}  data        - Users on the current page
 * @property {number}  total       - Total users matching the query
 * @property {number}  page        - Current page (1-indexed)
 * @property {number}  pageSize    - Items per page
 * @property {number}  totalPages  - Total number of pages
 */

/**
 * @typedef {Object} UserFilters
 * @property {string}     [search]    - Search term for name or email
 * @property {UserRole}   [role]      - Filter by role
 * @property {UserStatus} [status]    - Filter by status
 * @property {number}     [page]      - Page number (default: 1)
 * @property {number}     [pageSize]  - Items per page (default: 8)
 */

/**
 * @typedef {Object} UpdateRolePayload
 * @property {string}   id    - User id
 * @property {UserRole} role  - New role to assign
 */
