"use client";

import React from "react";
import { toast } from "@/Components/ui/use-toast";
import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";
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
import {
  createMotmGame,
  loadMotmLineup,
  loadMotmMatches,
  loadMotmVotings,
} from "@/application/motm/motmService";

export default function MotmPage() {
  const [items, setItems] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const [isCreateOpen, setIsCreateOpen] = React.useState(false);
  const [matches, setMatches] = React.useState([]);
  const [lineup, setLineup] = React.useState([]);
  const [matchId, setMatchId] = React.useState("");
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");
  const [selectedPlayers, setSelectedPlayers] = React.useState([]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function load() {
    setIsLoading(true);
    try {
      setItems(await loadMotmVotings());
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

  async function openCreate() {
    setIsCreateOpen(true);
    try {
      if (matches.length === 0) {
        setMatches(await loadMotmMatches());
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to load matches",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  }

  async function onSelectMatch(nextMatchId) {
    setMatchId(nextMatchId);
    setSelectedPlayers([]);
    if (!nextMatchId) {
      setLineup([]);
      return;
    }

    try {
      setLineup(await loadMotmLineup(nextMatchId));
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to load players",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  }

  function togglePlayer(playerId) {
    setSelectedPlayers((prev) => {
      const exists = prev.includes(playerId);
      if (exists) return prev.filter((id) => id !== playerId);
      if (prev.length >= 4) return prev;
      return [...prev, playerId];
    });
  }

  function resetCreateForm() {
    setMatchId("");
    setStartDate("");
    setEndDate("");
    setSelectedPlayers([]);
    setLineup([]);
  }

  async function submitCreate(e) {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await createMotmGame({
        matchId,
        startDate,
        endDate,
        players: selectedPlayers,
      });
      toast({ title: "Game created", description: "Voting has been published." });
      setIsCreateOpen(false);
      resetCreateForm();
      await load();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to create game",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Man of the Match"
        description="Manage votings and view results."
        actions={
          <>
            <Button onClick={openCreate}>Create game</Button>
            <Button variant="outline" onClick={load} disabled={isLoading}>
              {isLoading ? "Refreshing..." : "Refresh"}
            </Button>
          </>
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

      <Dialog
        open={isCreateOpen}
        onOpenChange={(open) => {
          setIsCreateOpen(open);
          if (!open) resetCreateForm();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a new game</DialogTitle>
            <DialogDescription>Publish a new MOTM voting.</DialogDescription>
          </DialogHeader>

          <form className="grid gap-4" onSubmit={submitCreate}>
            <div className="grid gap-2">
              <Label htmlFor="match">Match</Label>
              <select
                id="match"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={matchId}
                onChange={(e) => onSelectMatch(e.target.value)}
              >
                <option value="">Select a match</option>
                {matches.map((m) => (
                  <option key={m.id} value={String(m.id)}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="start">Start</Label>
              <Input
                id="start"
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="end">End</Label>
              <Input
                id="end"
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label>Players (max 4)</Label>
                <span className="text-xs text-muted-foreground">
                  {selectedPlayers.length}/4
                </span>
              </div>
              <div className="max-h-56 overflow-auto rounded-md border p-2">
                {lineup.length > 0 ? (
                  <div className="grid gap-2">
                    {lineup.map((p) => {
                      const checked = selectedPlayers.includes(String(p.id));
                      const disabled =
                        !checked && selectedPlayers.length >= 4;
                      return (
                        <label
                          key={p.id}
                          className="flex items-center gap-2 text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            onChange={() => togglePlayer(String(p.id))}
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
                onClick={() => setIsCreateOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Publishing..." : "Publish"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
