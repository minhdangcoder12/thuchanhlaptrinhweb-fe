/**
 * fetchModel - Fetch a model from the web server.
 * Trên CodeSandbox: đặt REACT_APP_API_URL = URL preview của backend (không / cuối).
 * Local cùng máy: để trống và dùng proxy, hoặc gán http://localhost:3001
 *
 * @param {string} url      Path API, ví dụ "/user/list"
 * @returns {Promise<unknown>} Parsed JSON body.
 */
const API_BASE = (process.env.REACT_APP_API_URL || "")
  .replace(/\/$/, "");

function fetchModel(url) {
  const requestUrl =
    url.startsWith("http://") || url.startsWith("https://")
      ? url
      : `${API_BASE}${url}`;
  return fetch(requestUrl).then((response) => {
    if (!response.ok) {
      return response.text().then((text) => {
        throw new Error(text || response.statusText || String(response.status));
      });
    }
    return response.json();
  });
}

export default fetchModel;
