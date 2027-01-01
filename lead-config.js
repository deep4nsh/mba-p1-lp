'use strict';
// Set an approved HTTPS endpoint to enable delivery. Never put CRM secrets here.
// Expected response: HTTP 2xx with JSON { "success": true } after storing the lead.
// Endpoint must support CORS for your deployed origin and accept application/json.
window.MBA_LEAD_CONFIG = Object.freeze({ endpoint: '' });
