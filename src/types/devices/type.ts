export type Device = {
  deviceid: string;
  createdat: number;
};

export interface DeviceListResponse {
  err: null | string;
  data: {
    devices: Device[];
  };
  msg: string;
}

export type DeviceRow = {
  id: string;
  deviceid: string;
  selectedid: number;
  createdat: number;
};
