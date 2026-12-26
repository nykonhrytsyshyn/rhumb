import type { JSX } from "react";

import { DiagramLibraryBulkDeleteDialog } from "./bulk-delete-dialog";
import { DiagramLibraryCard } from "./card";
import { DiagramLibraryCompare } from "./compare";
import { DiagramLibraryEmpty } from "./empty";
import { DiagramLibraryError } from "./error";
import { DiagramLibraryFilter } from "./filter";
import { DiagramLibraryGrid } from "./grid";
import { DiagramLibraryLoading } from "./loading";
import { DiagramLibraryNoMatches } from "./no-matches";
import { DiagramLibraryPagination } from "./pagination";
import { DiagramLibrarySaveForm } from "./save-form";
import { DiagramLibrarySearch } from "./search";
import { DiagramLibrarySelectToggle } from "./select-toggle";
import { DiagramLibrarySelectionAction } from "./selection-bar";
import { DiagramLibrarySelectionBar } from "./selection-bar";
import { DiagramLibraryShell, type DiagramLibraryShellProps } from "./shell";
import { DiagramLibraryUpdateChanges } from "./update-dialog";
import { DiagramLibraryUpdateDialog } from "./update-dialog";

interface DiagramLibraryComponent {
  (props: DiagramLibraryShellProps): JSX.Element;
  SaveForm: typeof DiagramLibrarySaveForm;
  Error: typeof DiagramLibraryError;
  Search: typeof DiagramLibrarySearch;
  Filter: typeof DiagramLibraryFilter;
  Loading: typeof DiagramLibraryLoading;
  Empty: typeof DiagramLibraryEmpty;
  NoMatches: typeof DiagramLibraryNoMatches;
  Grid: typeof DiagramLibraryGrid;
  Pagination: typeof DiagramLibraryPagination;
  Card: typeof DiagramLibraryCard;
  SelectToggle: typeof DiagramLibrarySelectToggle;
  SelectionBar: typeof DiagramLibrarySelectionBar;
  SelectionAction: typeof DiagramLibrarySelectionAction;
  BulkDeleteDialog: typeof DiagramLibraryBulkDeleteDialog;
  UpdateDialog: typeof DiagramLibraryUpdateDialog;
  Compare: typeof DiagramLibraryCompare;
  UpdateChanges: typeof DiagramLibraryUpdateChanges;
}

export const DiagramLibrary: DiagramLibraryComponent = Object.assign(
  DiagramLibraryShell,
  {
    SaveForm: DiagramLibrarySaveForm,
    Error: DiagramLibraryError,
    Search: DiagramLibrarySearch,
    Filter: DiagramLibraryFilter,
    Loading: DiagramLibraryLoading,
    Empty: DiagramLibraryEmpty,
    NoMatches: DiagramLibraryNoMatches,
    Grid: DiagramLibraryGrid,
    Pagination: DiagramLibraryPagination,
    Card: DiagramLibraryCard,
    SelectToggle: DiagramLibrarySelectToggle,
    SelectionBar: DiagramLibrarySelectionBar,
    SelectionAction: DiagramLibrarySelectionAction,
    BulkDeleteDialog: DiagramLibraryBulkDeleteDialog,
    UpdateDialog: DiagramLibraryUpdateDialog,
    Compare: DiagramLibraryCompare,
    UpdateChanges: DiagramLibraryUpdateChanges,
  },
);
