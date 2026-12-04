import { useEffect } from "react";
import { AgGridDataTable } from "../../components/Table";
import type { ColDef } from "@ag-grid-community/core";
import { usePostApi } from "../../hooks/use-post-api";
import type { ConfigListResponse, ConfigRow } from "../../types/configs/type";
import { useNavigate } from "react-router-dom";

const Configs = () => {
  const navigate = useNavigate();

  const {
    action: getConfigs,
    loading,
    data: configList,
  } = usePostApi<unknown, ConfigListResponse>({
    path: "/config/list",
    onError: (error) => {
      console.error(error);
    },
  });

  useEffect(() => {
    getConfigs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columnDefs: ColDef<ConfigRow>[] = [
    {
      headerName: "Config Id",
      field: "configid",
      filter: "agNumberColumnFilter",
    },
    { headerName: "Config Name", field: "configname", minWidth: 250 },
    { headerName: "MQTT URL", field: "mqtt_url", minWidth: 350 },
    {
      headerName: "MQTT Port",
      field: "mqtt_port",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "MQTT Protocol Version",
      field: "mqtt_protocol_version",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "Baudrate",
      field: "baudrate",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "Telemetry Active Timeout",
      field: "telemetry_active_timeout",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "Telemetry Inactive Timeout",
      field: "telemetry_inactive_timeout",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "No. of Fuel Tanks",
      field: "no_of_fuel_tank",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "Over Speed Threshold",
      field: "over_speed_thr",
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "SSL Enable",
      field: "ssl_enable",
      filter: "agNumberColumnFilter",
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold mb-4">Config List</h1>
        <button
          className="button"
          type="button"
          onClick={() => navigate("/fota-form")}
        >
          Upload Config
        </button>
      </div>
      <div style={{ width: "100%", maxWidth: "100vw" }}>
        <AgGridDataTable
          loading={loading}
          rowData={configList?.data?.configs || []}
          colDefs={columnDefs}
          keyColumn="configid"
          onRowDoubleClick={() => {}}
          onCellValueChanged={() => {}}
          enableHorizontalScroll={true}
          pagination={true}
          domLayoutAutoHeight={false}
          height="calc(100vh - 150px)"
        />
      </div>
    </div>
  );
};

export default Configs;
