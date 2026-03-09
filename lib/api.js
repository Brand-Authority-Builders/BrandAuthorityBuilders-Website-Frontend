const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

class APIClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async #request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  async #authenticatedRequest(endpoint, accessToken, options = {}) {
    return this.#request(endpoint, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  async login(email, password) {
    return this.#request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signup(email, password) {
    return this.#request('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async verifyToken(accessToken) {
    return this.#authenticatedRequest('/api/auth/verify', accessToken, {
      method: 'GET',
    });
  }

  async logout(accessToken) {
    return this.#authenticatedRequest('/api/auth/logout', accessToken, {
      method: 'POST',
    });
  }

  async getCredits(accessToken) {
    return this.#authenticatedRequest('/api/enrichment/credits', accessToken, {
      method: 'GET',
    });
  }

  async getProfiles(accessToken) {
    return this.#authenticatedRequest('/api/enrichment/exports', accessToken, {
      method: 'GET',
    });
  }

  async getEnrichmentHistory(accessToken, limit = 50, offset = 0) {
    return this.#authenticatedRequest(
      `/api/enrichment/history?limit=${limit}&offset=${offset}`,
      accessToken,
      { method: 'GET' }
    );
  }

  async getBulkRuns(accessToken) {
    return this.#authenticatedRequest('/api/bulk/runs', accessToken, {
      method: 'GET',
    });
  }

  async getBulkRunDetails(accessToken, runId) {
    return this.#authenticatedRequest(`/api/bulk/runs/${runId}`, accessToken, {
      method: 'GET',
    });
  }

  async deleteBulkRun(accessToken, runId) {
    return this.#authenticatedRequest(`/api/bulk/runs/${runId}`, accessToken, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new APIClient();
