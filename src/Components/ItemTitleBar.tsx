import React, { ReactNode, useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FloppyFill } from "react-bootstrap-icons";

interface ItemTitleBarProps {
  name: string;
  subtitle?: ReactNode;
  onNameChange: (name: string) => void;
  children?: ReactNode;
}

const ItemTitleBar: React.FC<ItemTitleBarProps> = ({
  name,
  subtitle,
  onNameChange,
  children,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const inputRef = useRef<HTMLInputElement>(null);
  const editingRef = useRef(false);

  useEffect(() => {
    if (!isEditing) setDraftName(name);
  }, [name, isEditing]);

  const startEditing = () => {
    setDraftName(name);
    editingRef.current = true;
    setIsEditing(true);
  };

  const finishEditing = (save: boolean) => {
    if (!editingRef.current) return;

    editingRef.current = false;
    setIsEditing(false);

    const nextName = draftName.trim();

    if (save && nextName && nextName !== name) {
      onNameChange(nextName);
    } else {
      setDraftName(name);
    }
  };

  return (
    <div className="card-header p-0">
      {isEditing ? (
        <div className="p-2">
          <div className="input-group input-group-sm">
            <input
              ref={inputRef}
              type="text"
              className="form-control"
              value={draftName}
              autoFocus
              onChange={(e) => setDraftName(e.target.value)}
              onBlur={() => finishEditing(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  finishEditing(true);
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  finishEditing(false);
                }
              }}
            />
            <button
              type="button"
              className="btn btn-outline-success"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => finishEditing(true)}
              title="Save name"
              aria-label="Save name"
            >
              <FloppyFill />
            </button>
          </div>
        </div>
      ) : (
        <div className="row g-0 align-items-center py-2 px-3">
          <div className="col overflow-hidden">
            <button
              type="button"
              className="btn btn-link p-0 text-body text-decoration-none fw-bold text-truncate d-block w-100 text-start"
              onClick={startEditing}
              title={name}
            >
              {name}
            </button>
            {subtitle && <div className="small text-muted">{subtitle}</div>}
          </div>

          <div className="col-auto d-flex align-items-center gap-2 ms-2">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemTitleBar;
