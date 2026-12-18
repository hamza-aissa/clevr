import { issueFormToken } from '../../../lib/form-guard.js';

export const dynamic = 'force-dynamic';
export function GET() { return Response.json({ token: issueFormToken() }, { headers: { 'Cache-Control': 'no-store' } }); }
