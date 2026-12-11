"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Compass,
  Home,
  Map,
  CalendarDays,
  ShieldCheck,
  UserCircle,
  Menu,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";


const Navbar = () => {
     const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Destinations", href: "/destinations", icon: Map },
    { name: "My Bookings", href: "/my-bookings", icon: CalendarDays },
    { name: "Admin", href: "/admin", icon: ShieldCheck },
  ];

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-md">
      <nav className="container mx-auto flex h-20 items-center justify-between px-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-teal-600 p-2 text-white">
            <Compass size={25} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Wander<span className="text-teal-600">lust</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-teal-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/profile" aria-label="Profile">
              <UserCircle size={22} />
            </Link>
          </Button>

          <Button variant="outline" asChild>
            <Link href="/login">Login</Link>
          </Button>

          <Button className="bg-teal-600 hover:bg-teal-700" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t bg-background p-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-sm font-medium hover:text-teal-600"
                >
                  <Icon size={19} />
                  {link.name}
                </Link>
              );
            })}

            <Link
              href="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-sm font-medium"
            >
              <UserCircle size={19} />
              Profile
            </Link>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1" asChild>
                <Link href="/login">Login</Link>
              </Button>

              <Button className="flex-1 bg-teal-600 hover:bg-teal-700" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
    );
};

export default Navbar;