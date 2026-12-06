import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { JournalText, GearFill } from "react-bootstrap-icons";

export interface LogConfigProps {
  logInterval?: number;
  logOnlyOnChange?: boolean;
  loggingEnabled: boolean;
}

interface LogConfigComponentProps {
  config: LogConfigProps;
  onChange: (config: LogConfigProps) => void;
  disabled?: boolean;
  showSettings?: boolean;
}

const LogConfig: React.FC<LogConfigComponentProps> = ({
  config,
  onChange,
  disabled = false,
  showSettings = true,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [localConfig, setLocalConfig] = useState(config);

  const updateConfig = (changes: Partial<LogConfigProps>) => {
    setLocalConfig((prev) => ({ ...prev, ...changes }));
  };

  const openSettings = () => {
    setLocalConfig(config);
    setShowModal(true);
  };

  const closeSettings = () => {
    onChange(localConfig);
    setShowModal(false);
  };

  return (
    <>
      <div className="btn-group">
        <button
          type="button"
          className={`btn btn-sm d-flex align-items-center gap-1 ${
            config.loggingEnabled ? "btn-success" : "btn-outline-secondary"
          }`}
          onClick={() =>
            onChange({
              ...config,
              loggingEnabled: !config.loggingEnabled,
            })
          }
          disabled={disabled}
          title={config.loggingEnabled ? "Disable logging" : "Enable logging"}
        >
          <JournalText size={15} />
          Log
        </button>

        {showSettings && (
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary rounded-start-0 d-flex align-items-center justify-content-center"
            style={{ width: "32px", height: "32px" }}
            onClick={openSettings}
            disabled={disabled}
            title="Logging settings"
            aria-label="Logging settings"
          >
            <GearFill size={15} />
          </button>
        )}
      </div>

      {showModal && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSettings();
          }}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div
            className="modal-dialog modal-sm modal-dialog-centered"
            role="document"
          >
            <div className="modal-content shadow">
              <div className="modal-header py-2">
                <h6 className="modal-title d-flex align-items-center gap-2">
                  <JournalText className="text-secondary" />
                  Logging settings
                </h6>

                <button
                  type="button"
                  className="btn-close"
                  onClick={closeSettings}
                  aria-label="Close"
                />
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label small text-muted">
                    Interval (seconds)
                  </label>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    className="form-control form-control-sm"
                    value={localConfig.logInterval ?? ""}
                    onChange={(e) =>
                      updateConfig({
                        logInterval:
                          e.target.value === ""
                            ? undefined
                            : Number(e.target.value),
                      })
                    }
                  />
                </div>

                <div className="form-check">
                  <input
                    id="log-only-on-change"
                    type="checkbox"
                    className="form-check-input"
                    checked={localConfig.logOnlyOnChange ?? false}
                    onChange={(e) =>
                      updateConfig({
                        logOnlyOnChange: e.target.checked,
                      })
                    }
                  />

                  <label
                    htmlFor="log-only-on-change"
                    className="form-check-label small"
                  >
                    Log only on change
                  </label>
                </div>
              </div>

              <div className="modal-footer py-2">
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={closeSettings}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LogConfig;
