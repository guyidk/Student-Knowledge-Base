import Image from "next/image";
import Link from "next/link";

import { Button } from "./ui/button";
import DarkModeToggle from "./DarkModeToggle";
import { shadow } from "@/styles/utils";

function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-background px-6" style={{
      boxShadow: shadow
    }}>
      {/* Left */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/Celerius.png"
            width={32}
            height={32}
            alt="Logo"
            className="rounded-full"
            priority
          />

          <span className="text-lg font-semibold">
            StudentKB
          </span>
        </Link>

        <nav className="flex gap-2">
          <Button asChild variant="secondary">
            <Link href="/notes">
              Notes
            </Link>
          </Button>

          <Button asChild variant="ghost">
            <Link href="/tasks">
              Tasks
            </Link>
          </Button>

          <Button asChild variant="ghost">
            <Link href="/calendar">
              Calendar
            </Link>
          </Button>

          <Button asChild variant="ghost">
            <Link href="/dashboard">
              Dashboard
            </Link>
          </Button>
        </nav>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <DarkModeToggle />
      </div>
    </header>
  );
}

export default Header;