"use client"

import * as React from "react"
import { DropdownMenuCheckboxItemProps } from "@/components/ui/dropdown-menu"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export function Dropdown() {

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Open</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                >
                    Profile
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                >
                    <button>Logout</button>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                >
                    Panel
                </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default DropdownMenu