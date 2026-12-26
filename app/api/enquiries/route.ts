import { formDatabase } from '@/lib/form-database';
import { saveEnquiry } from '@/lib/enquiries';
export async function POST(request: Request) {
  return saveEnquiry(request, {
    ...formDatabase,
    url: process.env.SOLYTES_SHEETS_WEBHOOK_URL,
    token: process.env.SOLYTES_SHEETS_WEBHOOK_TOKEN,
  });
}
