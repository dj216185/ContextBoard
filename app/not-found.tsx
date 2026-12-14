import Link from 'next/link'
export default function MissingPage() {
  return <main style={{maxWidth:640, margin:'12vh auto', padding:'2rem', color:'#183452'}}><h1>Page unavailable</h1><p>This address does not match a published guide.</p><Link href="/">Open the task guide</Link></main>
}
