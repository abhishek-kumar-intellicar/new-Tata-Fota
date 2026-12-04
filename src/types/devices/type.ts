export type Device = {
  vehno: string;
  devno: string;
  vinno: string;
  modelid: string;
  modelname: string;
};

export interface DeviceListResponse {
  err: null | string;
  data: {
    devices: Device[];
  };
  msg: string;
}

export type DeviceRow = Device & {
  files?: string;
};
