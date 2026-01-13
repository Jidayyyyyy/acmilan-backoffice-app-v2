"use client";

import React from "react";
import { motmsFormatter } from "@/helper";
import { fetchMotmVotings } from "@/infrastructure/api/motmApi";
import { toast } from "@/Components/ui/use-toast";
import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";
import { PageHeader } from "@/ui/components/PageHeader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Components/ui/table";

export default function MotmPage() {
  const [items, setItems] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);

  async function load() {
    setIsLoading(true);
    try {
      const data = await fetchMotmVotings();
      const list = Array.isArray(data) ? motmsFormatter(data) : [];
      setItems(list);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to load MOTM votings",
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Man of the Match"
        description="Manage votings and view results."
        actions={
          <Button variant="outline" onClick={load} disabled={isLoading}>
            {isLoading ? "Refreshing..." : "Refresh"}
          </Button>
        }
      />

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Match</TableHead>
                <TableHead>Start</TableHead>
                <TableHead>End</TableHead>
                <TableHead className="text-right">Votes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length > 0 ? (
                items.map((row) => (
                  <TableRow key={row.id || row.match_id}>
                    <TableCell className="font-medium">
                      {row.matchName}
                    </TableCell>
                    <TableCell>{row.start_date}</TableCell>
                    <TableCell>{row.end_date}</TableCell>
                    <TableCell className="text-right">
                      {row.total_votes}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center text-muted-foreground"
                  >
                    {isLoading ? "Loading..." : "No games available"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
