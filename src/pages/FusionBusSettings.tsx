import React, { useState, useEffect } from "react";
import GenericListGroup from "../Components/GenericListGroup";
import TitleBar from "../Components/TitleBar";
import VentDriveItem from "../Components/VentDriveItem";
import * as ApiService from "../api/apiService";
import { FusionBusApiData } from "../api/apiService";
import TempSensorItem from "../Components/TempSensorItem";
import { FusionBusConfig } from "../api/apiService";
import { Tab, Tabs } from "react-bootstrap";

const FusionBusSettings: React.FC = () => {
  const [items, setItems] = useState<ApiService.FusionBusApiData[]>([]);
  const [config, setConfig] = useState<FusionBusConfig | null>(null);
  useEffect(() => {
    const intervalId = setInterval(fetchList, 3000);
    fetchList();
    return () => clearInterval(intervalId); // Cleanup on unmount
  }, []);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const configData = await ApiService.getFusionBusConfig();
        setConfig(configData);
      } catch (error) {
        console.error("Error fetching FusionBus config:", error);
      }
    };
    fetchConfig();
  }, []);

  const fetchList = async () => {
    try {
      const data = await ApiService.getFusionBusList();
      setItems(data);
      // setItems(
      //   items.filter((item) => {
      //     if (item.type === "VentDrive") {
      //       return item;
      //     }
      //   })
      // );
    } catch (error) {
      console.error("Error fetching Sensor list:", error);
    }
  };

  const deleteSensor = async (id: string) => {
    try {
      await ApiService.deleteFusionBusItem(id);
    } catch (error) {
      console.error("Error deleting Sensor:", error);
    }
    fetchList(); //get updated list
  };

  const modifySensor = async (updatedItem: FusionBusApiData) => {
    try {
      await ApiService.modifyFusionBusItem(updatedItem.id, updatedItem);
    } catch (error) {
      console.error("Error modifying Sensor:", error);
    }
    fetchList(); // get updated list
  };

  const saveConfig = async (newConfig: FusionBusConfig) => {
    try {
      await ApiService.setFusionBusConfig(newConfig);
      alert("FusionBus config saved successfully!");
    } catch (error) {
      alert("Error saving FusionBus config. Please try again.");
      console.error("Error saving FusionBus config:", error);
    }
  };

  return (
    <>
      <div className="flex-d align-items-center">
        <TitleBar title="FusionBus Devices" />
        <div className="d-flex flex-column justify-content-center align-items-center w-100">
          <Tabs defaultActiveKey="sensors" className="mb-3">
            <Tab eventKey="sensors" title="Devices">
              <div className="d-flex flex-column justify-content-center align-items-center w-100">
                <GenericListGroup<ApiService.FusionBusApiData>
                  items={items}
                  onCreate={() => {}}
                  onRemove={deleteSensor}
                  onSave={modifySensor}
                  renderItem={(item, onSave, onRemove) => {
                    if (item.type === "VentDrive") {
                      return (
                        <VentDriveItem
                          item={item}
                          devices={items}
                          onSave={onSave}
                          onRemove={onRemove}
                        />
                      );
                    } else if (item.type === "TempSensor") {
                      return (
                        <TempSensorItem
                          item={item}
                          onSave={onSave}
                          onRemove={onRemove}
                        />
                      );
                    }
                    return (
                      <div className="d-flex align-items-center justify-content-between p-2">
                        <span>
                          {item.name} ({item.type})
                        </span>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteSensor(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    );
                  }}
                  defaultItemProps={{
                    id: "",
                    name: "Untitled Sensor",
                    status: false,
                  }}
                />
              </div>
            </Tab>
            <Tab eventKey="config" title="Config">
              {config && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveConfig(config);
                  }}
                >
                  <div className="mb-3">
                    <label htmlFor="maxFileSizeBytes" className="form-label">
                      FusionBus pin:
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="maxFileSizeBytes"
                      placeholder="Enter maximum size"
                      value={config?.sensorPin}
                      onChange={(e) =>
                        setConfig((prev) =>
                          prev
                            ? {
                                ...prev,
                                sensorPin: Number(e.target.value),
                              }
                            : prev,
                        )
                      }
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save Config
                  </button>
                </form>
              )}
            </Tab>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default FusionBusSettings;
