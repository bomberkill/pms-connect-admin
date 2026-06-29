"use client"

import { useTable } from "@refinedev/react-table"
import { HttpError } from "@refinedev/core"
import { SmartTable } from "@/components/ui/smart-table"
import { columns } from "./columns"
import { AdminUser } from "@/types/Admin"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export const AdminListPage = () => {
    const table = useTable<AdminUser, HttpError>({
        refineCoreProps: {
            resource: "admins",
            syncWithLocation: true,
        },
        columns: columns as any,
        enableSorting: true,
        enableFilters: true,
        initialState: {
            pagination: {
                pageSize: 10,
            }
        }
    })

    return (
        <div className="space-y-section pb-page-y">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Administrators</h2>
                    <p className="text-muted-foreground">
                        Manage system administrators and their roles.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button disabled variant="outline">
                        <Plus className="mr-2 h-4 w-4" /> Add Admin
                    </Button>
                </div>
            </div>


            <div className="flex items-center justify-between">
                <div className="flex flex-1 items-center space-x-2">
                    <Input
                        placeholder="Filter by name..."
                        value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                        onChange={(event) =>
                            table.getColumn("name")?.setFilterValue(event.target.value)
                        }
                        className="h-9 w-[150px] lg:w-[250px] shadow-sm bg-card border-0 ring-1 ring-border/50 focus-visible:ring-primary/50"
                    />
                </div>
            </div>

            <div className="rounded-xl border-0 shadow-md bg-card overflow-hidden py-6">
                <SmartTable table={table} columns={columns as any} className="p-0 border-0 shadow-none rounded-none" error={table.refineCore.tableQueryResult.error} />
            </div>
        </div>
    )
}