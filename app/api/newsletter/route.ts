import { formDatabase } from '@/lib/form-database';
import { subscribe } from '@/lib/enquiries';

export async function POST(request: Request) {
  return subscribe(request, formDatabase);
}
