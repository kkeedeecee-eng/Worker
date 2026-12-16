export default {
  async fetch(request, env, ctx) {
    if (request.method === 'POST') {
      const formData = await request.formData();
      const file = formData.get('file');
      
      console.log(`Received file: ${file.name}`);
      
      return new Response('OK', { status: 200 });
    }
    return new Response('Method Not Allowed', { status: 405 });
  }
};