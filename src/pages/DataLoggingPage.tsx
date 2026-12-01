import React, { useEffect, useState } from "react";
import TitleBar from "../Components/TitleBar";
import * as ApiService from "../api/apiService";
import "bootstrap/dist/css/bootstrap.min.css";
import { Tab, Tabs } from "react-bootstrap";
import LogFilesPage from "./LogFilesPage";

const DataLoggingPage: React.FC = () => {
  const [logConfig, setLogConfig] =
    useState<ApiService.DataLoggingConfigApiData | null>(null);

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    ApiService.getDataLoggingConfig()
      .then(setLogConfig)
      .catch((error) =>
        console.error("Error fetching Data Logging config:", error),
      );
  }, []);

  const saveConfig = async () => {
    if (!logConfig) return;

    setSaving(true);

    try {
      await ApiService.setDataLoggingConfig(logConfig);
      setLogConfig(await ApiService.getDataLoggingConfig());
    } catch (error) {
      console.error("Error saving Data Logging config:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <TitleBar title="Data Logging" />

      <div className="container mt-4">
        <div className="bg-light p-4 rounded border w-100 w-md-50 mx-auto">
          <Tabs defaultActiveKey="config" className="mb-3">
            <Tab eventKey="config" title="Config">
              {logConfig ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void saveConfig();
                  }}
                >
                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="enabled"
                      checked={logConfig.enabled}
                      onChange={(e) =>
                        setLogConfig({
                          ...logConfig,
                          enabled: e.target.checked,
                        })
                      }
                    />
                    <label className="form-check-label" htmlFor="enabled">
                      Logging Enabled
                    </label>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="maxFileSizeBytes" className="form-label">
                      Max File Size (bytes)
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="maxFileSizeBytes"
                      value={logConfig.maxFileSizeBytes}
                      onChange={(e) =>
                        setLogConfig({
                          ...logConfig,
                          maxFileSizeBytes: Number(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="maxFileRotationCount"
                      className="form-label"
                    >
                      Max File Rotation Count
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="maxFileRotationCount"
                      value={logConfig.maxFileRotationCount}
                      onChange={(e) =>
                        setLogConfig({
                          ...logConfig,
                          maxFileRotationCount: Number(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="basePath" className="form-label">
                      Base Path
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="basePath"
                      value={logConfig.basePath}
                      onChange={(e) =>
                        setLogConfig({
                          ...logConfig,
                          basePath: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="status" className="form-label">
                      Status
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="status"
                      disabled
                      value={logConfig.status}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save / Apply"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-4">
                  <div className="spinner-border spinner-border-sm me-2" />
                  Loading configuration...
                </div>
              )}
            </Tab>

            <Tab eventKey="raw" title="Raw Data">
              <LogFilesPage />
            </Tab>

            <Tab eventKey="charts" title="Charts & Analysis">
              {/* Charts content */}
            </Tab>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default DataLoggingPage;
