import { redirect } from 'next/navigation'

// The old tester sign-up page. Kept so links in old posts and bios still work.
export default function BetaPage() {
  redirect('/')
}
