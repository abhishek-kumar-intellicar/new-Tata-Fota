import { useEffect, useState } from "react";
import { AgGridDataTable } from "../../components/Table";
import type { ColDef, GroupCellRendererParams } from "@ag-grid-community/core";
import { usePostApi } from "../../hooks/use-post-api";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";
import type {
  ConfigFile,
  FileListResponse,
  FilesRow,
  GenerateFileRequestPayload,
  SelectedFileOption,
} from "../../types/devices/files/type";
import Modal from "../../components/Modal";
import styles from "./files.module.scss";
import CustomDropDown from "../../components/CustomDropDown";
import Breadcrumb from "../../components/Breadcrumb";
import { useFormik } from "formik";
import * as Yup from "yup";
import ToggleSwitch from "../../components/ToogleSwitch";
import { File } from "lucide-react";
import { successToast } from "../../utils/toast";

const Files = () => {
  const { deviceid } = useParams();
  const navigate = useNavigate();
  const [fileListData, setFileListData] = useState<ConfigFile[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToggled, setIsToggled] = useState(false);

  const formik = useFormik<{
    configFile: SelectedFileOption | null;
    clientCertFile: SelectedFileOption | null;
    caCertFile: SelectedFileOption | null;
    clientKeyFile: SelectedFileOption | null;
  }>({
    initialValues: {
      configFile: null,
      clientCertFile: null,
      caCertFile: null,
      clientKeyFile: null,
    },
    validationSchema: Yup.object().shape({}),
    onSubmit: (values) => {
      generateFile({
        nsid: values.configFile?.NSID || "",
        fileinfo: [
          {
            filedir: values.caCertFile?.DirPath || "",
            filename: values.caCertFile?.FileName || "",
            filesize: values.caCertFile?.FileSize || 0,
            filehash: values.caCertFile?.FileHash || "",
            filetype: values.caCertFile?.FileMeta.filetype || "",
          },
          {
            filedir: values.clientCertFile?.DirPath || "",
            filename: values.clientCertFile?.FileName || "",
            filesize: values.clientCertFile?.FileSize || 0,
            filehash: values.clientCertFile?.FileHash || "",
            filetype: values.clientCertFile?.FileMeta.filetype || "",
          },
          {
            filedir: values.clientKeyFile?.DirPath || "",
            filename: values.clientKeyFile?.FileName || "",
            filesize: values.clientKeyFile?.FileSize || 0,
            filehash: values.clientKeyFile?.FileHash || "",
            filetype: values.clientKeyFile?.FileMeta.filetype || "",
          },
          {
            filedir: values.configFile?.DirPath || "",
            filename: values.configFile?.FileName || "",
            filesize: values.configFile?.FileSize || 0,
            filehash: values.configFile?.FileHash || "",
            filetype: values.configFile?.FileMeta.filetype || "",
          },
        ],
      });
    },
  });

  const { values, errors, handleSubmit, touched, setFieldValue } = formik;

  const {
    action: getDevices,
    loading,
    data,
  } = usePostApi<unknown, FileListResponse>({
    path: `/file/list/${deviceid}`,
    onSuccess: (data) => {
      setFileListData(Object.values(data?.data).flat() as ConfigFile[]);
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const { action: fileTransferAction } = usePostApi<
    {
      nsid: string;
      filepath: string;
      filehash: string;
    },
    unknown
  >({
    path: `/file/filetransfer/${deviceid}`,
    onSuccess: (data) => {
      successToast(data?.msg || "File transferred successfully");
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const { action: cprocReeboot } = usePostApi<
    {
      deviceid: string;
    },
    unknown
  >({
    path: `/file/cmdgeneric/${deviceid}`,
    onSuccess: (data) => {
      successToast(data?.msg || "File transferred successfully");
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const { action: generateFile } = usePostApi<
    GenerateFileRequestPayload,
    unknown
  >({
    path: `/file/gen/${deviceid}`,
    onSuccess: (data) => {
      getDevices();
      successToast(data?.msg || "File generated successfully");
      setIsToggled(true);
      setIsModalOpen(false);
      setFieldValue(`configFile`, null);
      setFieldValue(`clientCertFile`, null);
      setFieldValue(`caCertFile`, null);
      setFieldValue(`clientKeyFile`, null);

      // setFileListData(Object.values(data?.data).flat() as ConfigFile[]);
    },
    onError: (error) => {
      console.error(error);
    },
  });

  useEffect(() => {
    getDevices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columnDefs: ColDef<FilesRow>[] = [
    { headerName: "Device NSID", field: "NSID" },
    { headerName: "File Name", field: "FileName", minWidth: 350 },
    { headerName: "File Type", field: "FileMeta.filetype" },
    { headerName: "File Size", field: "FileSize" },
    { headerName: "Updated By", field: "UpdatedBy" },
    {
      headerName: "File Id",
      field: "FileHash",
      minWidth: 480,
    },
    {
      headerName: "Is Active",
      field: "IsActive",
      cellRenderer: (params: GroupCellRendererParams) => {
        return params.value ? "Active" : "Inactive";
      },
    },
    {
      headerName: "Created at",
      field: "CreatedAt",
      filter: "agNumberColumnFilter",
      valueFormatter: (params) => {
        return moment(params.value).format("DD/MM/YYYY hh:mm:ss a");
      },
    },

    {
      headerName: "file transfer",
      field: "fileTransfer",
      cellRenderer: (params: GroupCellRendererParams) => {
        return (
          <File
            className="size-4 cursor-pointer"
            onClick={() => {
              fileTransferAction({
                nsid: params.data.NSID,
                filepath: params.data.DirPath + "/" + params.data.FileName,
                filehash: params.data.FileHash,
              });
            }}
          />
        );
      },
    },
  ];

  useEffect(() => {
    if (isToggled && data?.data) {
      setFileListData(
        data &&
          Object.values(data?.data)
            ?.reduce((acc, curr) => [...acc, ...curr], [])
            ?.filter((item: ConfigFile) => item.FileMeta.filetype === "laffbin")
            ?.map((e: ConfigFile, index: number) => ({ ...e, id: index })),
      );
    } else {
      setFileListData(
        data &&
          Object.values(data?.data)
            ?.reduce((acc, curr) => [...acc, ...curr], [])
            ?.filter((item: ConfigFile) => item.FileMeta.filetype !== "laffbin")
            ?.map((e: ConfigFile, index: number) => ({ ...e, id: index })),
      );
    }
  }, [data, isToggled]);

  return (
    <div>
      <div className="flex flex-col items-end justify-between mb-4">
        <div className="flex justify-between items-center mb-4 w-full">
          <Breadcrumb items={[`Device (${deviceid})`, `File List`]} />
          <div className="flex items-center gap-2">
            <button
              className="button"
              type="button"
              onClick={() => {
                cprocReeboot({ deviceid: deviceid });
              }}
            >
              Coproc Reboot
            </button>

            <button
              className="button"
              type="button"
              onClick={() => {
                setIsModalOpen(true);
                setFieldValue(`configFile`, null);
                setFieldValue(`clientCertFile`, null);
                setFieldValue(`caCertFile`, null);
                setFieldValue(`clientKeyFile`, null);
              }}
            >
              Generate New File
            </button>
            {/* fota-form */}
            <button
              className="button"
              type="button"
              onClick={() => navigate(`/fota-form/${deviceid}`)}
            >
              Upload File
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <p>Show Generated Files</p>
          <ToggleSwitch
            isToggled={isToggled}
            onToggle={() => setIsToggled(!isToggled)}
          />
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setFieldValue(`configFile`, null);
          setFieldValue(`clientCertFile`, null);
          setFieldValue(`caCertFile`, null);
          setFieldValue(`clientKeyFile`, null);
        }}
      >
        <form onSubmit={handleSubmit} className={styles.modalContent}>
          <h1>Generate New File</h1>

          <div className={styles.fileTypeContainer}>
            <CustomDropDown
              label="Config File"
              value={values.configFile}
              onChange={(value) => setFieldValue("configFile", value)}
              options={
                fileListData
                  ?.filter((item) => item.FileMeta.filetype === "config")
                  ?.map((item) => ({
                    label:
                      item.FileName +
                      `(${moment(item?.CreatedAt).format("DD/MM/YYYY hh:mm:ss a")})`,
                    value: item.FileName,
                    ...item,
                  })) || []
              }
              isError={Boolean(errors.configFile && touched.configFile)}
              errorMessage={errors.configFile}
              placeHolder="Select File Type"
              topContainerClassName={styles.selectContainer}
              childContainerClassName={styles.childContainerClassName}
            />

            <CustomDropDown
              label="Client Cert File"
              value={values.clientCertFile}
              onChange={(value) => setFieldValue("clientCertFile", value)}
              options={
                fileListData
                  ?.filter((item) => item.FileMeta.filetype === "clientCert")
                  ?.map((item) => ({
                    label:
                      item.FileName +
                      `(${moment(item?.CreatedAt).format("DD/MM/YYYY hh:mm:ss a")})`,
                    value: item.FileName,
                    ...item,
                  })) || []
              }
              placeHolder="Select File Type"
              isError={Boolean(errors.clientCertFile && touched.clientCertFile)}
              errorMessage={errors.clientCertFile}
              topContainerClassName={styles.selectContainer}
              childContainerClassName={styles.childContainerClassName}
            />
          </div>

          <div className={styles.fileTypeContainer}>
            <CustomDropDown
              label="CA Cert File"
              value={values.caCertFile}
              onChange={(value) => setFieldValue("caCertFile", value)}
              options={
                fileListData
                  ?.filter((item) => item.FileMeta.filetype === "caCert")
                  ?.map((item) => ({
                    label:
                      item.FileName +
                      `(${moment(item?.CreatedAt).format("DD/MM/YYYY hh:mm:ss a")})`,
                    value: item.FileName,
                    ...item,
                  })) || []
              }
              isError={Boolean(errors.caCertFile && touched.caCertFile)}
              errorMessage={errors.caCertFile}
              placeHolder="Select File Type"
              topContainerClassName={styles.selectContainer}
              childContainerClassName={styles.childContainerClassName}
            />

            <CustomDropDown
              label="Client Key File"
              value={values.clientKeyFile}
              onChange={(value) => setFieldValue("clientKeyFile", value)}
              isError={Boolean(errors.clientKeyFile && touched.clientKeyFile)}
              errorMessage={errors.clientKeyFile}
              options={
                fileListData
                  ?.filter((item) => item.FileMeta.filetype === "client-key")
                  ?.map((item) => ({
                    label:
                      item.FileName +
                      `(${moment(item?.CreatedAt).format("DD/MM/YYYY hh:mm:ss a")})`,
                    value: item.FileName,
                    ...item,
                  })) || []
              }
              placeHolder="Select File Type"
              topContainerClassName={styles.selectContainer}
              childContainerClassName={styles.childContainerClassName}
            />
          </div>

          <div className={styles.buttonContainer}>
            <button className="button" type="submit">
              Generate File
            </button>
            <button
              className="button"
              type="button"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
      <div style={{ width: "100%", maxWidth: "100vw" }}>
        <AgGridDataTable
          loading={loading}
          rowData={
            fileListData?.map((item, index) => ({ ...item, id: index })) || []
          }
          colDefs={
            isToggled
              ? columnDefs
              : (columnDefs.filter(
                  (item) => item.field !== "fileTransfer",
                ) as ColDef<FilesRow>[])
          }
          keyColumn="id"
          onRowDoubleClick={() => {}}
          onCellValueChanged={() => {}}
          enableHorizontalScroll={false}
          pagination={true}
          domLayoutAutoHeight={false}
          height="calc(100vh - 200px)"
        />
      </div>
    </div>
  );
};

export default Files;
