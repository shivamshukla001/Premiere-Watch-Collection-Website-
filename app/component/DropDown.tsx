'use client'
import { useSession, signOut } from 'next-auth/react'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    LogOutIcon,
    ListOrderedIcon,
    ShieldUserIcon,
    UserIcon,
    Moon,
    Sun,
} from "lucide-react"
import Link from "next/link"
import { useTheme } from '../../app/context/ThemeContext'

export function DropdownMenuIcons() {
    const { data: session } = useSession()
    const { theme, toggleTheme } = useTheme()
    const isAdmin = session?.user?.role === 'ADMIN'
    
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='outline' className="bg-theme-card border-theme text-theme-primary">
                    Profile
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-theme-card border-theme">
                <DropdownMenuItem>
                    <Link href="/profile" className="flex items-center gap-2 w-full text-theme-primary">
                        <UserIcon className="w-4 h-4" />
                        My Profile
                    </Link>
                </DropdownMenuItem>
                
                {isAdmin && (
                    <>
                        <DropdownMenuItem>
                            <Link href="/admin/orders" className="flex items-center gap-2 w-full text-theme-primary">
                                <ListOrderedIcon className="w-4 h-4" />
                                All Orders
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href="/admin/users" className="flex items-center gap-2 w-full text-theme-primary">
                                <ShieldUserIcon className="w-4 h-4" />
                                All Users
                            </Link>
                        </DropdownMenuItem>
                    </>
                )}
                
                <DropdownMenuSeparator className="bg-border" />
                
                {/* THEME TOGGLE */}
                <DropdownMenuItem onClick={toggleTheme} className="cursor-pointer">
                    <div className="flex items-center gap-2 w-full text-theme-primary">
                        {theme === 'dark' ? (
                            <>
                                <Sun className="w-4 h-4 text-yellow-500" />
                                <span>Light Mode</span>
                            </>
                        ) : (
                            <>
                                <Moon className="w-4 h-4 text-blue-600" />
                                <span>Dark Mode</span>
                            </>
                        )}
                    </div>
                </DropdownMenuItem>
                
                <DropdownMenuSeparator className="bg-border" />
                
                <DropdownMenuItem variant="destructive">
                    <button onClick={() => signOut()} className="flex items-center gap-2 w-full text-left">
                        <LogOutIcon className="w-4 h-4" />
                        Log out
                    </button>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}