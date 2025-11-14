import axios from 'axios';

// Tika server URL - can be configured via environment variable
const TIKA_SERVER_URL = process.env.TIKA_SERVER_URL || 'http://localhost:9998';

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  const config = {
    headers: { 'Content-Type': 'application/pdf', 'Accept': 'text/plain' },
    responseType: 'text' as const,
    timeout: 30000
  };

  // Try different endpoints and methods for Tika 3.x compatibility
  const endpoints = [
    { url: `${TIKA_SERVER_URL}/tika`, method: 'put' as const },
    { url: `${TIKA_SERVER_URL}/tika/plain`, method: 'put' as const },
    { url: `${TIKA_SERVER_URL}/tika`, method: 'post' as const },
  ];

  for (const endpoint of endpoints) {
    try {
      const response = endpoint.method === 'put'
        ? await axios.put(endpoint.url, buffer, config)
        : await axios.post(endpoint.url, buffer, config);
      
      return response.data.trim();
    } catch (err) {
      // If this is the last endpoint, log the error
      if (endpoint === endpoints[endpoints.length - 1]) {
        if (axios.isAxiosError(err)) {
          if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT') {
            console.error(`Tika extraction error: Tika server is not running or not accessible at ${TIKA_SERVER_URL}`);
            console.error('Please ensure the Tika server is started. Run: start-tika.bat or docker-compose up -d tika');
          } else if (err.response) {
            console.error('Tika extraction error: Server responded with status', err.response.status);
            console.error('Response:', err.response.data);
          } else {
            console.error('Tika extraction error:', err.message);
            console.error('Error code:', err.code);
          }
        } else {
          console.error('Tika extraction error:', err);
        }
        throw err;
      }
      // Continue to next endpoint if this one failed
      continue;
    }
  }

  throw new Error('All Tika extraction methods failed');
}
