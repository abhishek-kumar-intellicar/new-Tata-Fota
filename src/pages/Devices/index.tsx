import { useEffect, useState } from "react";
import { AgGridDataTable } from "../../components/Table";
import type { ColDef, GroupCellRendererParams } from "@ag-grid-community/core";
import { usePostApi } from "../../hooks/use-post-api";
import moment from "moment";
import type { DeviceListResponse, DeviceRow } from "../../types/devices/type";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import Modal from "../../components/Modal";
import styles from "./devices.module.scss";
import CustomInput from "../../components/Input";
import { useFormik } from "formik";
import * as Yup from "yup";
import Loader from "../../components/Loader";
import { successToast } from "../../utils/toast";

const Devices = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const formik = useFormik<{ deviceId: string }>({
    initialValues: {
      deviceId: "",
    },

    validationSchema: Yup.object().shape({
      deviceId: Yup.string()
        .required("Device ID is required")
        .length(16, "Device ID must be 16 characters long"),
    }),

    onSubmit: (values) => {
      addDevice({ deviceid: values.deviceId });
    },
  });

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    touched,
    resetForm,
    // setFieldValue,
  } = formik;

  const {
    action: getDevices,
    loading,
    data: deviceList,
  } = usePostApi<unknown, DeviceListResponse>({
    path: "/device/list",
  });

  const {
    action: addDevice,
    loading: addDeviceLoading,
    // data: addDeviceResponse,
  } = usePostApi<
    { deviceid: string },
    { data: { deviceid: string }; err: null | string; msg: string }
  >({
    path: "/device/add",
    onSuccess: (data) => {
      console.log(data, "?????");
      if (data.data.deviceid === values.deviceId) {
        successToast(data?.msg || "Device added successfully");
        resetForm();
        setIsModalOpen(false);
        getDevices();
      }
    },
    onError: (error) => {
      console.log(error);
    },
  });

  useEffect(() => {
    getDevices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columnDefs: ColDef<DeviceRow>[] = [
    { headerName: "Device Id", field: "deviceid" },
    {
      headerName: "Created at",
      field: "createdat",
      filter: "agNumberColumnFilter",
      valueFormatter: (params) => {
        return moment(params.value).format("DD/MM/YYYY hh:mm:ss a");
      },
    },
    {
      headerName: "Files",
      field: "selectedid",
      filter: "agNumberColumnFilter",
      cellRenderer: (params: GroupCellRendererParams) => {
        return (
          <Eye
            className="size-4 cursor-pointer"
            onClick={() => navigate(`/files/${params.data.deviceid}`)}
          />
        );
      },
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold mb-4">Device List</h1>
        <button className="button" onClick={() => setIsModalOpen(true)}>
          Add Device
        </button>
      </div>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
        >
          <form onSubmit={handleSubmit} className={styles.modalContent}>
            <h1>Add Device</h1>
            <CustomInput
              placeholder="Enter Device ID"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.deviceId}
              name="deviceId"
              errorMessage={errors.deviceId}
              isError={!!errors.deviceId && !!touched.deviceId}
            />

            <div className={styles.buttonContainer}>
              <button
                className="button"
                type="submit"
                style={{ height: "54px", width: "109px" }}
              >
                {addDeviceLoading ? <Loader /> : "Add"}
              </button>
              <button
                className="button"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
      <div style={{ width: "100%", maxWidth: "100vw" }}>
        <AgGridDataTable
          loading={loading}
          rowData={deviceList?.data?.devices || []}
          colDefs={columnDefs}
          keyColumn="deviceid"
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
