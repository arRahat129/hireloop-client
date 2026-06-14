import Link from "next/link";
// Using explicit Gravity Icon names for the UI controls
import { LogoFacebook, LogoLinkedin, LogoGithub } from "@gravity-ui/icons";

export default function Footer() {
    return (
        <footer className="w-full bg-[#000000] text-[#8E8E93] font-sans pt-20 pb-10 px-8 border-t border-neutral-900">
            <div className="mx-auto max-w-7xl">

                {/* Main Layout Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-4 pb-16">

                    {/* Left Block: Logo & Copy Description */}
                    <div className="md:col-span-5 flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-3 w-max">
                            {/* Brand Geometric Accent Box */}
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-500 shadow-md">
                                <span className="text-sm font-black tracking-tighter text-white">H</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">
                                Hiring<span className="text-[#A2A2A7] font-normal ml-1">Loop</span>
                            </span>
                        </Link>

                        <p className="max-w-xs text-[15px] leading-relaxed text-[#545456]">
                            The AI-native career platform. Built for people who take their work seriously.
                        </p>
                    </div>

                    {/* Right Block: 3-Column Navigation Links Matrix */}
                    <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">

                        {/* Column 1: Product */}
                        <div className="flex flex-col gap-5">
                            <h3 className="text-[15px] font-semibold text-[#3B42F6] tracking-wide">
                                Product
                            </h3>
                            <ul className="flex flex-col gap-4">
                                <li>
                                    <Link href="/jobs" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Job discovery
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/worker-ai" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Worker AI
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/companies" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Companies
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/salary" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Salary data
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 2: Navigations */}
                        <div className="flex flex-col gap-5">
                            <h3 className="text-[15px] font-semibold text-[#3B42F6] tracking-wide">
                                Navigations
                            </h3>
                            <ul className="flex flex-col gap-4">
                                <li>
                                    <Link href="/help" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Help center
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/library" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Career library
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/contact" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3: Resources */}
                        <div className="flex flex-col gap-5">
                            <h3 className="text-[15px] font-semibold text-[#3B42F6] tracking-wide">
                                Resources
                            </h3>
                            <ul className="flex flex-col gap-4">
                                <li>
                                    <Link href="/brand" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Brand Guideline
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/news" className="text-[14px] text-[#727278] hover:text-white transition-colors">
                                        Newsroom
                                    </Link>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* Bottom Section: Separated Action / Legal Sub-rows */}
                <div className="border-t border-neutral-900/60 pt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                    {/* Social Box Group */}
                    <div className="flex items-center gap-3">
                        <a
                            href="#"
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0C0C0D] text-[#8E8E93] hover:bg-neutral-900 hover:text-white transition-colors"
                            aria-label="Facebook"
                        >
                            <LogoFacebook className="h-[18px] w-[18px]" />
                        </a>
                        <a
                            href="#"
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3F43FE] text-white hover:opacity-90 transition-opacity"
                            aria-label="Pinterest Channel"
                        >
                            <LogoGithub className="h-[18px] w-[18px]" />
                        </a>
                        <a
                            href="#"
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0C0C0D] text-[#8E8E93] hover:bg-neutral-900 hover:text-white transition-colors"
                            aria-label="LinkedIn"
                        >
                            <LogoLinkedin className="h-[18px] w-[18px]" />
                        </a>
                    </div>

                    {/* Copyright Metadata block & Hyperlinks */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#48484A]">
                        <span>Copyright 2024 —Hire Loop</span>
                        <div className="flex items-center gap-3">
                            <Link href="/terms" className="hover:text-neutral-400 transition-colors">
                                Terms &amp; Policy
                            </Link>
                            <span className="text-[#2C2C2E]">-</span>
                            <Link href="/privacy" className="hover:text-neutral-400 transition-colors">
                                Privacy Guideline
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
}