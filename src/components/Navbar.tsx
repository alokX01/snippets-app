import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between h-14 px-6 border-b">
      <h1 className="font-bold text-lg">Snippets</h1>
      <div className="flex gap-4">
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>
        <Link href="/snippets" className="hover:text-blue-600">
          Snippets
        </Link>
        <Link href="/snippet/new" className="hover:text-blue-600">
          New
        </Link>
      </div>
    </nav>
  )
}