"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "../app/globals.css"
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu"
import LoadingBar from "react-top-loading-bar";
import { toast } from "react-toastify";

const Header = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false)


  }, []);
  const handleLogin = async () => {
    router.push('/login')
  };

  const handleLogout = async () => {

    try {
      router.push("/");
      localStorage.clear();
      location.reload();
      toast.info("Logged Out!");
    } catch (error) {
      toast.error("Logout error:", error);
    }
  };

  let navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact-us" },
  ];

  if (user?.role === 'counslor') {
    navLinks = [
      ...navLinks,
      { name: 'Dashboard', href: '/counselor-dashboard' },
      { name: 'History', href: '/counselor-dashboard/history' },
      { name: 'Earnings', href: '/counselor-dashboard/earning' },
    ];
  }
  if (user?.role === 'admin') {
    navLinks = [
      ...navLinks,
      { name: 'Add Counselor', href: '/admin/add-counselor' },
      { name: 'All Counselor', href: '/admin/All-counselor' },
      { name: 'Dashboard', href: '/admin/admin-panel' },
      { name: 'Appointments', href: '/admin/all-appointment' },
      { name: 'Earning', href: '/admin/Earning' },
    ];
  }



  const isActive = (href) => router.pathname === href;

  const [progress, setprogress] = useState(0)



  useEffect(() => {
    setprogress(30)

    setTimeout(() => {
      setprogress(70)
    }, 100);

    setTimeout(() => {
      setprogress(100)
    }, 800);

  }, [pathname])

  return (
    <nav className="bg-background/50 p-4 top-0 sticky shadow-md border-b backdrop-blur z-10">
      <LoadingBar color="#f11946"
        progress={progress}
        onLoaderFinished={() => setprogress(0)} />
      <div className=" container mx-auto flex pb-4 items-center  justify-between">
        <div className="flex items-center gap-2 h-12">
          <Link href="/" className="flex items-center gap-2">
            {/* <img
              src=""
              alt=""
              className="h-10 object-contain hover:scale-105"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            /> */}

            <span className=" text-2xl font-bold hover:text-blue-600">Demo</span>
          </Link>
        </div>

        <div className="hidden md:flex space-x-15 items-center">
          {navLinks.map(({ name, href }) => (
            <Link
              key={name}
              href={href}
              className={`hover:font-semibold hover:scale-105 ${isActive(href)
                ? "text-indigo-600 dark:text-indigo-400"
                : " hover:text-indigo-600 dark:hover:text-indigo-400"
                }`}
            >
              {name}
            </Link>
          ))}
          <div className='flex items-center'>
            {
              loading ? (
                <div className="w-8 h-8 bg-gray-200 animate-pulse rounded-full"></div>

              ) : user ? (
                <div className="flex items-center space-x-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <img
                        src={"/profile.png"}
                        alt={user?.name || "Profile"}
                        className="w-10 h-10 rounded-full border border-black object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem><Link href={'/profile'}>Profile</Link></DropdownMenuItem>
                      {user?.role === 'user' ?
                        <DropdownMenuItem><Link href={'/myappointment'}>My Appointment</Link></DropdownMenuItem>
                        : null}
                      <DropdownMenuItem> <Button onClick={handleLogout} className="">Logout</Button></DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ) : (
                <Button onClick={() => { router.push('/login') }} className="mx-1" variant="outline">Login</Button>

              )
            }

          </div>

        </div>
        <div className="space-x-3 flex items-center justify-end">
          {/* <ModeToggle /> */}
          <button onClick={() => setIsOpen(prev => !prev)} className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
        {/* Sidebar (below header) */}
        {isOpen && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden fixed top-[60px] left-0 w-full z-40 shadow-xl border-t p-4 rounded-b-2xl"
          >
            <div className="md:hidden absolute left-0 w-full bg-white rounded-2xl border-t shadow-md z-40 p-4">
              {/* Nav links */}
              <div className="flex flex-col gap-4">
                {navLinks.map(({ name, href }) => (
                  <Link
                    key={name}
                    href={href}
                    className={`hover:font-semibold hover:scale-105 ${isActive(href)
                      ? "text-indigo-600"
                      : " hover:text-indigo-600"
                      }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {name}
                  </Link>
                ))}

                {/* Auth Section */}
                {loading ? (
                  <div className="w-8 h-8 bg-gray-200 animate-pulse rounded-full" />
                ) : user ? (
                  <>
                    <Link href="/profile" onClick={() => setIsOpen(false)} className="">Profile</Link>
                    {user?.role === 'user' ?
                      <Link href="/myappointment" className="">My Appointment</Link>
                      : null}
                    <Button onClick={() => { handleLogout(); setIsOpen(false); }}>Logout</Button>
                  </>
                ) : (
                  <Button onClick={() => { router.push('/login') }} variant="outline" className="text-sm">Login</Button>
                )}
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </nav >

  );
};

export default Header;
