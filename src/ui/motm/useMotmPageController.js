import React from "react";
import { toast } from "@/Components/ui/use-toast";
import {
  createMotmGame,
  deleteMotmGame,
  loadMotmLineup,
  loadMotmMatches,
  loadMotmVotings,
  updateMotmGame,
} from "@/application/motm/motmService";
import { toDateTimeLocalInputValue } from "@/ui/motm/motmDateTime";

function toNonEmptyString(value) {
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

function getVotingMatchId(voting) {
  if (!voting || typeof voting !== "object") return "";
  return toNonEmptyString(voting.match_id);
}

function getVotingId(voting) {
  if (!voting || typeof voting !== "object") return "";
  return toNonEmptyString(voting.id);
}

function getVotingPlayerIds(voting) {
  if (!voting || typeof voting !== "object") return [];
  const players = Array.isArray(voting.players) ? voting.players : [];
  return players
    .map((p) => toNonEmptyString(p?.provider_id))
    .filter((id) => Boolean(id));
}

function toggleSelectedPlayer(prev, playerId) {
  const exists = prev.includes(playerId);
  if (exists) return prev.filter((id) => id !== playerId);
  if (prev.length >= 4) return prev;
  return [...prev, playerId];
}

export function useMotmPageController() {
  const [items, setItems] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [votesPage, setVotesPage] = React.useState(1);
  const [votesLimit, setVotesLimit] = React.useState(25);
  const [votesTotal, setVotesTotal] = React.useState(0);
  const [votesTotalPages, setVotesTotalPages] = React.useState(1);

  const [matches, setMatches] = React.useState([]);
  const [isMatchesLoading, setIsMatchesLoading] = React.useState(false);

  const loadMatches = React.useCallback(async () => {
    setIsMatchesLoading(true);
    try {
      setMatches(await loadMotmMatches());
    } catch (error) {
      console.log("error", error);
      toast({
        variant: "destructive",
        title: "Failed to load matches",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsMatchesLoading(false);
    }
  }, []);

  const loadVotings = React.useCallback(async ({ page, limit } = {}) => {
    const nextPage = typeof page === "number" ? page : votesPage;
    const nextLimit = typeof limit === "number" ? limit : votesLimit;
    setIsLoading(true);
    try {
      const response = await loadMotmVotings({
        page: nextPage,
        limit: nextLimit,
      });
      setItems(response.items);
      setVotesPage(response.page);
      setVotesLimit(response.limit);
      setVotesTotal(response.total);
      setVotesTotalPages(response.totalPages);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to load MOTM votings",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsLoading(false);
    }
  }, [votesLimit, votesPage]);

  const refresh = React.useCallback(async () => {
    await loadVotings();
  }, [loadVotings]);

  React.useEffect(() => {
    loadVotings();
  }, [loadVotings]);

  React.useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  const ensureMatchesLoaded = React.useCallback(async () => {
    if (matches.length > 0) return;
    await loadMatches();
  }, [loadMatches, matches.length]);

  // Create dialog state
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);
  const [createLineup, setCreateLineup] = React.useState([]);
  const [createMatchId, setCreateMatchId] = React.useState("");
  const [createStartDate, setCreateStartDate] = React.useState("");
  const [createEndDate, setCreateEndDate] = React.useState("");
  const [createSelectedPlayers, setCreateSelectedPlayers] = React.useState([]);
  const [isCreating, setIsCreating] = React.useState(false);

  const resetCreateForm = React.useCallback(() => {
    setCreateMatchId("");
    setCreateStartDate("");
    setCreateEndDate("");
    setCreateSelectedPlayers([]);
    setCreateLineup([]);
  }, []);

  const openCreate = React.useCallback(async () => {
    setIsCreateOpen(true);
    await ensureMatchesLoaded();
  }, [ensureMatchesLoaded]);

  const onSelectCreateMatch = React.useCallback(async (nextMatchId) => {
    setCreateMatchId(nextMatchId);
    setCreateSelectedPlayers([]);
    if (!nextMatchId) {
      setCreateLineup([]);
      return;
    }
    try {
      setCreateLineup(await loadMotmLineup(nextMatchId));
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to load players",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  }, []);

  const submitCreate = React.useCallback(
    async (e) => {
      e.preventDefault();
      if (isCreating) return;

      setIsCreating(true);
      try {
        await createMotmGame({
          matchId: createMatchId,
          startDate: createStartDate,
          endDate: createEndDate,
          players: createSelectedPlayers,
        });
        toast({ title: "Game created", description: "Voting has been published." });
        setIsCreateOpen(false);
        resetCreateForm();
        await loadVotings({ page: 1 });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Failed to create game",
          description: error instanceof Error ? error.message : "Something went wrong.",
        });
      } finally {
        setIsCreating(false);
      }
    },
    [
      createEndDate,
      createMatchId,
      createSelectedPlayers,
      createStartDate,
      isCreating,
      loadVotings,
      resetCreateForm,
    ]
  );

  // Edit dialog state
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [editTarget, setEditTarget] = React.useState(null);
  const [editLineup, setEditLineup] = React.useState([]);
  const [editMatchId, setEditMatchId] = React.useState("");
  const [editStartDate, setEditStartDate] = React.useState("");
  const [editEndDate, setEditEndDate] = React.useState("");
  const [editSelectedPlayers, setEditSelectedPlayers] = React.useState([]);
  const [isUpdating, setIsUpdating] = React.useState(false);

  const resetEditForm = React.useCallback(() => {
    setEditTarget(null);
    setEditMatchId("");
    setEditStartDate("");
    setEditEndDate("");
    setEditSelectedPlayers([]);
    setEditLineup([]);
  }, []);

  const openEdit = React.useCallback(
    async (voting) => {
      setEditTarget(voting);
      setIsEditOpen(true);

      await ensureMatchesLoaded();

      const matchId = getVotingMatchId(voting);
      setEditMatchId(matchId);
      setEditStartDate(toDateTimeLocalInputValue(voting?.start_date));
      setEditEndDate(toDateTimeLocalInputValue(voting?.end_date));
      setEditSelectedPlayers(getVotingPlayerIds(voting));

      if (!matchId) {
        setEditLineup([]);
        return;
      }

      try {
        setEditLineup(await loadMotmLineup(matchId));
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Failed to load players",
          description: error instanceof Error ? error.message : "Something went wrong.",
        });
      }
    },
    [ensureMatchesLoaded]
  );

  const onSelectEditMatch = React.useCallback(async (nextMatchId) => {
    setEditMatchId(nextMatchId);
    setEditSelectedPlayers([]);
    if (!nextMatchId) {
      setEditLineup([]);
      return;
    }
    try {
      setEditLineup(await loadMotmLineup(nextMatchId));
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to load players",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  }, []);

  const submitEdit = React.useCallback(
    async (e) => {
      e.preventDefault();
      if (isUpdating) return;

      const voteId = getVotingId(editTarget);
      if (!voteId) {
        toast({
          variant: "destructive",
          title: "Failed to update game",
          description: "Missing vote id.",
        });
        return;
      }

      setIsUpdating(true);
      try {
        await updateMotmGame({
          voteId,
          startDate: editStartDate,
          endDate: editEndDate,
          players: editSelectedPlayers,
        });
        toast({ title: "Game updated" });
        setIsEditOpen(false);
        resetEditForm();
        await loadVotings();
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Failed to update game",
          description: error instanceof Error ? error.message : "Something went wrong.",
        });
      } finally {
        setIsUpdating(false);
      }
    },
    [
      editEndDate,
      editSelectedPlayers,
      editStartDate,
      editTarget,
      isUpdating,
      loadVotings,
      resetEditForm,
    ]
  );

  // Results dialog state
  const [isResultsOpen, setIsResultsOpen] = React.useState(false);
  const [resultsTarget, setResultsTarget] = React.useState(null);

  const openResults = React.useCallback((voting) => {
    setResultsTarget(voting);
    setIsResultsOpen(true);
  }, []);

  const closeResults = React.useCallback(() => {
    setIsResultsOpen(false);
    setResultsTarget(null);
  }, []);

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const openDelete = React.useCallback((voting) => {
    setDeleteTarget(voting);
    setIsDeleteOpen(true);
  }, []);

  const closeDelete = React.useCallback(() => {
    setIsDeleteOpen(false);
    setDeleteTarget(null);
  }, []);

  const confirmDelete = React.useCallback(async () => {
    if (isDeleting) return;

    const voteId = getVotingId(deleteTarget);
    if (!voteId) {
      toast({
        variant: "destructive",
        title: "Failed to delete game",
        description: "Missing vote id.",
      });
      return;
    }

    setIsDeleting(true);
    try {
      await deleteMotmGame(voteId);
      toast({ title: "Game deleted" });
      closeDelete();
      await loadVotings();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to delete game",
        description: error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsDeleting(false);
    }
  }, [closeDelete, deleteTarget, isDeleting, loadVotings]);

  return {
    items,
    isLoading,
    refresh,
    loadVotings,

    matches,
    isMatchesLoading,
    votes: {
      page: votesPage,
      limit: votesLimit,
      total: votesTotal,
      totalPages: votesTotalPages,
      setPage: setVotesPage,
      setLimit: setVotesLimit,
    },

    create: {
      isOpen: isCreateOpen,
      setIsOpen: (open) => {
        setIsCreateOpen(open);
        if (!open) resetCreateForm();
      },
      open: openCreate,
      matchId: createMatchId,
      startDate: createStartDate,
      endDate: createEndDate,
      lineup: createLineup,
      selectedPlayers: createSelectedPlayers,
      setStartDate: setCreateStartDate,
      setEndDate: setCreateEndDate,
      onSelectMatch: onSelectCreateMatch,
      togglePlayer: (playerId) =>
        setCreateSelectedPlayers((prev) => toggleSelectedPlayer(prev, playerId)),
      submit: submitCreate,
      isSubmitting: isCreating,
    },

    edit: {
      isOpen: isEditOpen,
      setIsOpen: (open) => {
        setIsEditOpen(open);
        if (!open) resetEditForm();
      },
      open: openEdit,
      target: editTarget,
      matchId: editMatchId,
      startDate: editStartDate,
      endDate: editEndDate,
      lineup: editLineup,
      selectedPlayers: editSelectedPlayers,
      setStartDate: setEditStartDate,
      setEndDate: setEditEndDate,
      onSelectMatch: onSelectEditMatch,
      togglePlayer: (playerId) =>
        setEditSelectedPlayers((prev) => toggleSelectedPlayer(prev, playerId)),
      submit: submitEdit,
      isSubmitting: isUpdating,
    },

    results: {
      isOpen: isResultsOpen,
      open: openResults,
      close: closeResults,
      target: resultsTarget,
    },

    remove: {
      isOpen: isDeleteOpen,
      open: openDelete,
      close: closeDelete,
      confirm: confirmDelete,
      target: deleteTarget,
      isSubmitting: isDeleting,
    },
  };
}

