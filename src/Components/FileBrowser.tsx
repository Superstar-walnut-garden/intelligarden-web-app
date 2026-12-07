import React from "react";
import { FileExplorerEntry } from "../api/apiService";
import { Spinner } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";

interface FileBrowserProps {
  path: string;
  entries: FileExplorerEntry[];
  loading: boolean;
  error: string | null;
  canGoUp: boolean;
  onGoUp: () => void;
  onDirectoryClick: (path: string) => void;
  onFileClick: (path: string) => void;
  onDelete: (path: string) => void;
  onRefresh: () => void;
}

const FileBrowser: React.FC<FileBrowserProps> = ({
  path,
  entries,
  loading,
  error,
  canGoUp,
  onGoUp,
  onDirectoryClick,
  onFileClick,
  onDelete,
  onRefresh,
}) => {
  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-3">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={onGoUp}
          disabled={!canGoUp || loading}
        >
          &larr; Up
        </button>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={onRefresh}
          disabled={loading}
          title="Refresh directory"
        >
          ↻
        </button>

        <span className="text-muted small text-break">{path}</span>
      </div>

      {error ? (
        <div className="alert alert-danger mb-0">{error}</div>
      ) : loading ? (
        <div className="text-center py-4">
          <Spinner animation="border" size="sm" className="me-2" />
          Loading directory...
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center text-muted py-4">
          This directory is empty.
        </div>
      ) : (
        <div className="list-group">
          {entries.map((entry) => (
            <button
              key={entry.path}
              type="button"
              className="list-group-item list-group-item-action d-flex align-items-center justify-content-between"
              onClick={() =>
                entry.isDirectory
                  ? onDirectoryClick(entry.path)
                  : onFileClick(entry.path)
              }
            >
              <span className="text-break">
                <span className="me-2">{entry.isDirectory ? "📁" : "📄"}</span>
                {entry.name}
              </span>

              <span className="d-flex align-items-center gap-3 ms-3">
                <small className="text-muted text-nowrap">
                  {entry.isDirectory
                    ? "Folder"
                    : `${entry.size.toLocaleString()} B`}
                </small>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger border-0"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(entry.path);
                  }}
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash />
                </button>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileBrowser;
