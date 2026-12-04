import { useEffect } from "react";
import { AgGridDataTable } from "../../components/Table";
import type { ColDef, GroupCellRendererParams } from "@ag-grid-community/core";
import { usePostApi } from "../../hooks/use-post-api";
import type { DeviceListResponse, DeviceRow } from "../../types/devices/type";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

const Devices = () => {
  const navigate = useNavigate();

  const {
    action: getDevices,
    loading,
    data: deviceList,
  } = usePostApi<unknown, DeviceListResponse>({
    path: "/device/list",
    onError: (error) => {
      console.error(error);
    },
  });

  useEffect(() => {
    getDevices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columnDefs: ColDef<DeviceRow>[] = [
    { headerName: "Device No", field: "devno" },
    { headerName: "Vehicle No", field: "vehno" },
    { headerName: "VIN No", field: "vinno" },
    { headerName: "Model Id", field: "modelid" },
    { headerName: "Model Name", field: "modelname", minWidth: 350 },
    {
      headerName: "Files",
      field: "files",
      filter: false,
      cellRenderer: (params: GroupCellRendererParams) => {
        return (
          <Eye
            className="size-4 cursor-pointer"
            onClick={() => navigate(`/files/${params.data.devno}`)}
          />
        );
      },
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold mb-4">Device List</h1>
      </div>
      <div style={{ width: "100%", maxWidth: "100vw" }}>
        <AgGridDataTable
          loading={loading}
          rowData={deviceList?.data?.devices || []}
          colDefs={columnDefs}
          keyColumn="devno"
          onRowDoubleClick={() => {}}
          onCellValueChanged={() => {}}
          enableHorizontalScroll={false}
          pagination={true}
          domLayoutAutoHeight={false}
          height="calc(100vh - 150px)"
        />
      </div>
    </div>
  );
};

export default Devices;
