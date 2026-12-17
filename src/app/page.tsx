// src/app/page.tsx -- TypeScript / root redirect to /pool / Next.js
import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect('/pool');
}
