"use client";

import { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { User, GetAllUsersArgsType, UserTypeGQL } from '@/types/User';
import StatusBadge from "../cells";
import { NameEmailCell } from "../cells/NameEmailCell";
import { ActionsCell } from "../cells/ActionsCell";
import { Paginator } from "../Paginator";
import { format } from "date-fns";

export function UsersTable({ rows }: { rows: User[] }) {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { pageRows, pageCount } = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return {
      pageRows: rows.slice(start, end),
      pageCount: Math.max(1, Math.ceil(rows.length / pageSize)),
    };
  }, [rows, page]);

  // Reset to page 1 if rows shrink below current page
  if (page > 1 && rows.length <= (page - 1) * pageSize) {
    setPage(1);
  }

  return (
    <Card className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[220px]">Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Registration Date</TableHead>
            <TableHead>Activity Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {pageRows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center text-sm text-muted-foreground">
                No users found.
              </TableCell>
            </TableRow>
          ) : (
            pageRows.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="py-4">
                  <NameEmailCell user={u} />
                </TableCell>
                <TableCell className="py-4">{u.email}</TableCell>
                <TableCell className="py-4">
                  {format(new Date(u.createdAt), "yyyy-MM-dd")}
                </TableCell>
                <TableCell className="py-4">
                  <StatusBadge status={u.accountStatus} />
                </TableCell>
                <TableCell className="py-4 text-right">
                  <ActionsCell userId={u.id} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between border-t px-4 py-3">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium">{pageRows.length}</span> of{" "}
          <span className="font-medium">{rows.length}</span>
        </p>
        <Paginator page={page} pageCount={pageCount} onPageChange={setPage} />
      </div>
    </Card>
  );
}
