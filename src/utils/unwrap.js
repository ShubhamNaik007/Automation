// Helper for wrapped API endpoints
export async function unwrap(promise) {
  const response = await promise;
  return response.data.data;
}
