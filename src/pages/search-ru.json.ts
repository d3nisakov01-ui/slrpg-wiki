import { searchIndex } from '../lib/search-index.ts';
export const GET = () => new Response(JSON.stringify(searchIndex('ru')), { headers: { 'content-type': 'application/json; charset=utf-8' } });
