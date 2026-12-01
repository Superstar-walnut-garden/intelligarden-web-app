import React, { useEffect, useMemo, useState } from "react";
import { Modal, Button, Spinner } from "react-bootstrap";
import JsonView from "@uiw/react-json-view";

interface FileViewerProps {
  filePath: string | null;
  content: string | null;
  loading: boolean;
  error: string | null;
  show: boolean;
  onClose: () => void;
}

type ViewMode = "raw" | "json";

const FileViewer: React.FC<FileViewerProps> = ({
  filePath,
  content,
  loading,
  error,
  show,
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>("json");

  const parsed = useMemo(() => {
    if (content === null) return { valid: false, value: null };

    try {
      return { valid: true, value: JSON.parse(content) as unknown };
    } catch {
      return { valid: false, value: null };
    }
  }, [content]);

  useEffect(() => {
    setViewMode(parsed.valid ? "json" : "raw");
  }, [filePath, parsed.valid]);

  return (
    <Modal show={show} onHide={onClose} size="lg" scrollable>
      <Modal.Header closeButton>
        <Modal.Title className="fs-6 text-break">
          {filePath?.split("/").pop() ?? "File Viewer"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" size="sm" className="me-2" />
            Loading file...
          </div>
        ) : error ? (
          <div className="alert alert-danger mb-0">{error}</div>
        ) : content !== null ? (
          <>
            <div className="d-flex align-items-start mb-3">
              <div className="d-inline-flex p-1 bg-secondary-subtle rounded-3 border">
                <Button
                  size="sm"
                  variant="light"
                  className={`rounded-2 border-0 px-3 ${
                    viewMode === "raw"
                      ? "bg-white text-dark shadow-sm fw-semibold"
                      : "bg-transparent text-secondary"
                  }`}
                  onClick={() => setViewMode("raw")}
                >
                  Raw
                </Button>

                <Button
                  size="sm"
                  variant="light"
                  className={`rounded-2 border-0 px-3 ${
                    viewMode === "json"
                      ? "bg-white text-dark shadow-sm fw-semibold"
                      : "bg-transparent text-secondary"
                  }`}
                  disabled={!parsed.valid}
                  onClick={() => setViewMode("json")}
                >
                  JSON
                </Button>
              </div>
            </div>

            {viewMode === "raw" ? (
              <pre className="mb-0 overflow-auto">{content}</pre>
            ) : (
              <JsonView
                value={parsed.value as object}
                displayDataTypes={false}
                displayObjectSize={false}
                enableClipboard={false}
              />
            )}
          </>
        ) : null}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default FileViewer;
