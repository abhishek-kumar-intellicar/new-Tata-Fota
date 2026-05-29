export interface FileMeta {
  filetype: string;
}

export interface ConfigFile {
  NSID: string;
  DirPath: string;
  FileName: string;
  GCSPath: string;
  FileSize: number;
  FileHash: string;
  IsActive: boolean;
  FileMeta: FileMeta;
  CreatedAt: number;
  UpdatedAt: number;
  UpdatedBy: string;
  filehash: string
}

export interface Data {
  config: ConfigFile[];
  clientCert: ConfigFile[];
  caCert: ConfigFile[];
  "client-key": ConfigFile[];
}

export interface FileListResponse {
  data: Data;
  msg: string;
}

export type FilesRow = {
  id: string;
  NSID: string;
  FileName: string;
  FileSize: number;
  CreatedAt: number;
  UpdatedBy: string;
  IsActive: boolean;
  FileMeta: FileMeta;
  fileTransfer: boolean;
  FileHash: string
};

export type SelectedFileOption = ConfigFile & { label: string; value: string };

export interface GenerateFileRequestPayload {
  nsid: string;
  fileinfo: {
    filedir: string;
    filename: string;
    filesize: number;
    filehash: string;
    filetype: string;
  }[];
}
