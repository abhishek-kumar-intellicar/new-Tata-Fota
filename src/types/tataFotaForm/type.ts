export interface FormValues {
  config_version: number;
  configType1: {
    deviceid: string;
    vin: string;
    vin_len: number;
    veh_no: string;
    vehno_len: number;
    telemetry_active_timeout: number;
    telemetry_inactive_timeout: number;
    telemetry_sleep_timeout: number;
    can_active_timeout: number;
    can_inactive_timeout: number;
    can_sleep_timeout: number;
  };

  configType2: {
    baudrate: number;
    odometer_src: number;
    fuel_src: number;
    no_of_fuel_tank: number;
    primary_fuel_tank_capacity: number;
    secondary_fuel_tank_capacity: number;
    def_available: number;
    def_capacity: number;
  };

  configType3: {
    events_enabled: number;
    debounce: number;
    vin_plug_thr: number;
    vin_low_thr: number;
    vin_low_hyst: number;
    vin_unplug_thr: number;
    vin_drain_thr: number;
    vbat_low_thr: number;
    vbat_low_hyst: number;
    engine_on_thr: number;
    // vin_delta_thr: number,
    // alert_stop_till: number,
    // engine_onoff_hyst: number;
    engine_off_thr: number;
    over_speed_thr: number;
    over_speed_hyst: number;
    ha_thr: number;
    hb_thr: number;
    rt_thr: number;
    spd_src_for_mob_immob: number;
    immob_speed_thr: number;
    immob_speed_hyst_time: number;
  };

  configType4: {
    client_id: number;
    mqtt_protocol_version: number;
    pdp_context_id: number;
    keep_alive_time: number;
    clean_session: number;
    packet_timeout: number;
    retry_count: number;
    timeout_notice: number;
    will_enable: number;
    will_qos: number;
    will_retain: number;
    will_topic: string;
    will_msg: string;
    recv_mode: number;
    send_mode: number;
    view_mode: number;
    ping_interval: number;
    ssl_enable: number;
    ssl_cid: number;
    ssl_version: number;
    cipher_suite: number;
    secure_level: number;
    ignore_local_time: number;
    negotiate_time: number;
    sni: number;
    ignore_multi_cert_chain_verify: number;
    ignore_invalid_certsign: number;
    dtls_enable: number;
    ssl_ignore_check_item: number;
    mqtt_platform: number;
    mqtt_url: string;
    mqtt_port: number;
    username: string;
    password: string;
    devjoin_topic: string;
    devjoin_topic_rsp: string;
    devjoin_msg_factory: string;
    devjoin_msg_provision: string;
    mob_immob_cmd_topic: string;
    mob_immob_status_topic: string;
  };

  caCert: File | null;
  clientCert: File | null;
  clientKey: File | null;
}

export type FileUploadResponse = {
  err: null;
  data: {
    Err: null;
    Data: {
      CreatedAt: number;
      FileName: string;
      FileSize: number;
      FileHash: string;
      IsActive: boolean;
      FileMeta: {
        fileType?: string;
        filetype?: string;
      };
      UpdatedAt: null;
    } | null;
    Msg: string;
  } | null;
  msg: string;
};
