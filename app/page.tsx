import { redirect } from 'next/navigation';

export default function RootPage() {
  // This automatically sends users to the signup page when they visit the site
  redirect('/signup');
}