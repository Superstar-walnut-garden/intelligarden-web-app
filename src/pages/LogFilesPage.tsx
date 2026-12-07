import React, { useCallback, useEffect, useState } from "react";
import * as ApiService from "../api/apiService";
import FileBrowser from "../Components/FileBrowser";
import FileViewer from "../Components/FileViewer";

const ROOT_PATH = "/";

const LogFilesPage: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(ROOT_PATH);
  const [entries, setEntries] = useState<ApiService.FileExplorerEntry[]>([]);
  const [directoryLoading, setDirectoryLoading] = useState(true);
  const [directoryError, setDirectoryError] = useState<string | null>(null);

  const [selectedFilePath, setSelectedFilePath] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [fileLoading, setFileLoading] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const loadDirectory = useCallback(async (path: string) => {
    setDirectoryLoading(true);
    setDirectoryError(null);

    try {
      const directory = await ApiService.getDirectory(path);

      setCurrentPath(directory.path);
      setEntries(directory.entries);
    } catch (error) {
      console.error("Error fetching directory:", error);
      setDirectoryError("Failed to load directory.");
    } finally {
      setDirectoryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDirectory(ROOT_PATH);
  }, [loadDirectory]);

  const openFile = async (path: string) => {
    setSelectedFilePath(path);
    setFileContent(null);
    setFileError(null);
    setFileLoading(true);

    try {
      setFileContent(await ApiService.getLogFile(path));
    } catch (error) {
      console.error("Error fetching file:", error);
      setFileError("Failed to load file.");
    } finally {
      setFileLoading(false);
    }
  };

  const closeFile = () => {
    setSelectedFilePath(null);
    setFileContent(null);
    setFileError(null);
  };

  const goUp = () => {
    const parentPath =
      currentPath.replace(/\/+$/, "").split("/").slice(0, -1).join("/") || "/";

    void loadDirectory(parentPath);
  };

  const deleteEntry = async (path: string) => {
    if (!window.confirm(`Are you sure you want to delete "${path}"?`)) return;

    try {
      await ApiService.removeLogFile(path);
      await loadDirectory(currentPath);

      if (selectedFilePath === path) closeFile();
    } catch (error) {
      console.error("Error deleting entry:", error);
      setDirectoryError("Failed to delete entry.");
    }
  };

  return (
    <>
      <FileBrowser
        path={currentPath}
        entries={entries}
        loading={directoryLoading}
        error={directoryError}
        canGoUp={currentPath !== ROOT_PATH && currentPath !== "/"}
        onGoUp={goUp}
        onDirectoryClick={loadDirectory}
        onFileClick={openFile}
        onDelete={deleteEntry}
        onRefresh={() => loadDirectory(currentPath)}
      />

      <FileViewer
        filePath={selectedFilePath}
        content={fileContent}
        loading={fileLoading}
        error={fileError}
        show={selectedFilePath !== null}
        onClose={closeFile}
      />
    </>
  );
};

export default LogFilesPage;
