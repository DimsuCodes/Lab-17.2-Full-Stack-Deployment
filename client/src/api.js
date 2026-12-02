// The backend's address. On Render this comes from REACT_APP_API_URL.
// Locally it's empty, so requests go through the "proxy" in package.json.
const API_URL = process.env.REACT_APP_API_URL || '';

export default API_URL;
