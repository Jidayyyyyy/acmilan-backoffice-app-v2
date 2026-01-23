"use client";

import React from "react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/Components/ui/dialog";
import { PageHeader } from "@/ui/components/PageHeader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Components/ui/table";
import { useMotmPageController } from "@/ui/motm/useMotmPageController";
import { formatMatchDate } from "@/ui/motm/motmDateTime";

export default function MotmPage() {
  const controller = useMotmPageController();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Man of the Match"
        description="Manage votings and view results."
        actions={
          <>
            <Button onClick={controller.create.open}>Create game</Button>
            <Button
              variant="outline"
              onClick={controller.refresh}
              disabled={controller.isLoading}
            >
              {controller.isLoading ? "Refreshing..." : "Refresh"}
            </Button>
          </>
        }
      />

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Match</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Start</TableHead>
              <TableHead>End</TableHead>
              <TableHead className="text-right">Votes</TableHead>
              <TableHead className="text-right">Options</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {controller.items.length > 0 ? (
              controller.items.map((row) => (
                <TableRow key={row.id || row.match_id}>
                  <TableCell className="font-medium">{row.matchName}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {row.matchDate ? formatMatchDate(row.matchDate) : "-"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatMatchDate(row.start_date)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatMatchDate(row.end_date)}
                  </TableCell>
                  <TableCell className="text-right">
                    {typeof row.total_votes === "number" ? row.total_votes : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => controller.edit.open(row)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => controller.results.open(row)}
                      >
                        Results
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => controller.remove.open(row)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  {controller.isLoading ? "Loading..." : "No votings available"}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Page {controller.votes.page} / {controller.votes.totalPages} •{" "}
          {controller.votes.total} total
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => controller.loadVotings({ page: controller.votes.page - 1 })}
            disabled={controller.isLoading || controller.votes.page <= 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => controller.loadVotings({ page: controller.votes.page + 1 })}
            disabled={
              controller.isLoading ||
              controller.votes.page >= controller.votes.totalPages
            }
          >
            Next
          </Button>
        </div>
      </div>

      <Dialog
        open={controller.create.isOpen}
        onOpenChange={controller.create.setIsOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a new game</DialogTitle>
            <DialogDescription>Publish a new MOTM voting.</DialogDescription>
          </DialogHeader>

          <form className="grid gap-4" onSubmit={controller.create.submit}>
            <div className="grid gap-2">
              <Label htmlFor="match">Match</Label>
              <select
                id="match"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={controller.create.matchId}
                onChange={(e) => controller.create.onSelectMatch(e.target.value)}
              >
                <option value="">Select a match</option>
                {controller.matches.map((m) => {
                  const dateLabel = formatMatchDate(m.datetime || m.date);
                  const label = dateLabel ? `${m.name} - ${dateLabel}` : m.name;
                  return (
                    <option key={m.id} value={String(m.id)}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="start">Start</Label>
              <Input
                id="start"
                type="datetime-local"
                value={controller.create.startDate}
                onChange={(e) => controller.create.setStartDate(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="end">End</Label>
              <Input
                id="end"
                type="datetime-local"
                value={controller.create.endDate}
                onChange={(e) => controller.create.setEndDate(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label>Players (max 4)</Label>
                <span className="text-xs text-muted-foreground">
                  {controller.create.selectedPlayers.length}/4
                </span>
              </div>
              <div className="max-h-56 overflow-auto rounded-md border p-2">
                {controller.create.lineup.length > 0 ? (
                  <div className="grid gap-2">
                    {controller.create.lineup.map((p) => {
                      const checked = controller.create.selectedPlayers.includes(
                        String(p.id)
                      );
                      const disabled =
                        !checked && controller.create.selectedPlayers.length >= 4;

                      return (
                        <label
                          key={p.id}
                          className="flex items-center gap-2 text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            onChange={() => controller.create.togglePlayer(String(p.id))}
                          />
                          <span className={disabled ? "text-muted-foreground" : ""}>
                            {p.name}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Select a match to load players.
                  </div>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => controller.create.setIsOpen(false)}
                disabled={controller.create.isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={controller.create.isSubmitting}>
                {controller.create.isSubmitting ? "Publishing..." : "Publish"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={controller.edit.isOpen} onOpenChange={controller.edit.setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit game</DialogTitle>
            <DialogDescription>Update an existing MOTM voting.</DialogDescription>
          </DialogHeader>

          <form className="grid gap-4" onSubmit={controller.edit.submit}>
            <div className="grid gap-2">
              <Label htmlFor="edit-match">Match</Label>
              <select
                id="edit-match"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={controller.edit.matchId}
                onChange={(e) => controller.edit.onSelectMatch(e.target.value)}
              >
                <option value="">Select a match</option>
                {controller.matches.map((m) => {
                  const dateLabel = formatMatchDate(m.datetime || m.date);
                  const label = dateLabel ? `${m.name} - ${dateLabel}` : m.name;
                  return (
                    <option key={m.id} value={String(m.id)}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-start">Start</Label>
              <Input
                id="edit-start"
                type="datetime-local"
                value={controller.edit.startDate}
                onChange={(e) => controller.edit.setStartDate(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-end">End</Label>
              <Input
                id="edit-end"
                type="datetime-local"
                value={controller.edit.endDate}
                onChange={(e) => controller.edit.setEndDate(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label>Players (max 4)</Label>
                <span className="text-xs text-muted-foreground">
                  {controller.edit.selectedPlayers.length}/4
                </span>
              </div>
              <div className="max-h-56 overflow-auto rounded-md border p-2">
                {controller.edit.lineup.length > 0 ? (
                  <div className="grid gap-2">
                    {controller.edit.lineup.map((p) => {
                      const checked = controller.edit.selectedPlayers.includes(
                        String(p.id)
                      );
                      const disabled =
                        !checked && controller.edit.selectedPlayers.length >= 4;

                      return (
                        <label
                          key={p.id}
                          className="flex items-center gap-2 text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            onChange={() => controller.edit.togglePlayer(String(p.id))}
                          />
                          <span className={disabled ? "text-muted-foreground" : ""}>
                            {p.name}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Select a match to load players.
                  </div>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => controller.edit.setIsOpen(false)}
                disabled={controller.edit.isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={controller.edit.isSubmitting}>
                {controller.edit.isSubmitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={controller.results.isOpen}
        onOpenChange={(open) => (open ? null : controller.results.close())}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{controller.results.target?.matchName || "Results"}</DialogTitle>
            <DialogDescription>
              {typeof controller.results.target?.total_votes === "number"
                ? `${controller.results.target.total_votes} votes`
                : ""}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3">
            {(controller.results.target?.players || []).length > 0 ? (
              (controller.results.target.players || []).map((player) => {
                const pct = Math.floor(Number.parseFloat(player?.percentage));
                const value = Number.isFinite(pct) ? pct : 0;
                const votes =
                  typeof player?.votes === "number" ? player.votes : undefined;

                return (
                  <div key={player.provider_id} className="grid gap-1">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-medium">{player.name}</span>
                      <span className="text-muted-foreground">
                        {value}%{typeof votes === "number" ? ` - ${votes} votes` : ""}
                      </span>
                    </div>
                    <progress className="w-full" value={value} max="100" />
                  </div>
                );
              })
            ) : (
              <div className="text-sm text-muted-foreground">No results.</div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={controller.results.close}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={controller.remove.isOpen} onOpenChange={controller.remove.close}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete game</DialogTitle>
            <DialogDescription>
              This will permanently delete{" "}
              <span className="font-medium">
                {controller.remove.target?.matchName || "this game"}
              </span>
              .
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={controller.remove.close}
              disabled={controller.remove.isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={controller.remove.confirm}
              disabled={controller.remove.isSubmitting}
            >
              {controller.remove.isSubmitting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
