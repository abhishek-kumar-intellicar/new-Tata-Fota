import styles from "./tataFotaForm.module.scss";
import CustomInput from "../../components/Input";
import { useFormik } from "formik";
import * as Yup from "yup";
import type {
  ConfigUploadPayload,
  ConfigUploadResponse,
  FormValues,
} from "../../types/tataFotaForm/type";
import { initialValues } from "../../utils/constants/tataFotaForm/constant";
import { usePostApi } from "../../hooks/use-post-api";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb";
import { successToast } from "../../utils/toast";

const TataFotaForm = () => {
  const navigate = useNavigate();

  const { action: uploadConfigAction, loading: uploadConfigLoading } =
    usePostApi<ConfigUploadPayload, ConfigUploadResponse>({
      path: "/config/upload",
      onSuccess: (data) => {
        successToast(data?.msg || "Config uploaded successfully");
        navigate(-1);
      },
      onError: (error) => {
        console.error(error);
      },
    });

  const formik = useFormik<FormValues>({
    initialValues: initialValues,
    validationSchema: Yup.object().shape({
      configType1: Yup.object().shape({
        configname: Yup.string().trim().required("Config name is required"),
      }),
    }),
    onSubmit: (values) => {
      uploadConfigAction({
        ...values.configType1,
        configname: values.configType1.configname.trim(),
        ...values.configType2,
        ...values.configType3,
        ...values.configType4,
      });
    },
  });

  const { handleChange, handleBlur, values, errors, handleSubmit, touched } =
    formik;

  return (
    <form onSubmit={handleSubmit} className={styles.tataFotaForm}>
      <Breadcrumb items={[`Config List`, `Upload Config`]} />
      <div className={styles.accordionContainer}>
        <div>
          <div className={styles.accordionTitle}>Config Type 1</div>

          <div className={styles.inputSection}>
            <CustomInput
              type="text"
              placeholder="Config Name"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.configname}
              name="configType1.configname"
              errorMessage={errors.configType1?.configname}
              isError={
                !!errors.configType1?.configname &&
                !!touched.configType1?.configname
              }
            />

            <CustomInput
              type="number"
              placeholder="Telemetry Active timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.telemetry_active_timeout}
              name="configType1.telemetry_active_timeout"
              errorMessage={errors.configType1?.telemetry_active_timeout}
              isError={
                !!errors.configType1?.telemetry_active_timeout &&
                !!touched.configType1?.telemetry_active_timeout
              }
            />
            <CustomInput
              type="number"
              placeholder="Telemetry Inactive Timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.telemetry_inactive_timeout}
              name="configType1.telemetry_inactive_timeout"
              errorMessage={errors.configType1?.telemetry_inactive_timeout}
              isError={
                !!errors.configType1?.telemetry_inactive_timeout &&
                !!touched.configType1?.telemetry_inactive_timeout
              }
            />
            <CustomInput
              type="number"
              placeholder="Telemetry Sleep Timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.telemetry_sleep_timeout}
              name="configType1.telemetry_sleep_timeout"
              errorMessage={errors.configType1?.telemetry_sleep_timeout}
              isError={
                !!errors.configType1?.telemetry_sleep_timeout &&
                !!touched.configType1?.telemetry_sleep_timeout
              }
            />
            <CustomInput
              type="number"
              placeholder="Can Active Timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.can_active_timeout}
              name="configType1.can_active_timeout"
              errorMessage={errors.configType1?.can_active_timeout}
              isError={
                !!errors.configType1?.can_active_timeout &&
                !!touched.configType1?.can_active_timeout
              }
            />
            <CustomInput
              type="number"
              placeholder="Can Inactive Timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.can_inactive_timeout}
              name="configType1.can_inactive_timeout"
              errorMessage={errors.configType1?.can_inactive_timeout}
              isError={
                !!errors.configType1?.can_inactive_timeout &&
                !!touched.configType1?.can_inactive_timeout
              }
            />
            <CustomInput
              type="number"
              placeholder="Can Sleep Timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType1.can_sleep_timeout}
              name="configType1.can_sleep_timeout"
              errorMessage={errors.configType1?.can_sleep_timeout}
              isError={
                !!errors.configType1?.can_sleep_timeout &&
                !!touched.configType1?.can_sleep_timeout
              }
            />
          </div>
        </div>
      </div>

      <div className={styles.accordionContainer}>
        <div>
          <h1 className={styles.accordionTitle}>Config Type 2</h1>
          <div className={styles.inputSection}>
            <CustomInput
              type="number"
              placeholder="Baudrate"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.baudrate as number}
              name="configType2.baudrate"
              errorMessage={errors.configType2?.baudrate}
              isError={
                !!errors.configType2?.baudrate &&
                !!touched.configType2?.baudrate
              }
            />
            <CustomInput
              type="number"
              placeholder="Odometer Source"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.odometer_src as number}
              name="configType2.odometer_src"
              errorMessage={errors.configType2?.odometer_src}
              isError={
                !!errors.configType2?.odometer_src &&
                !!touched.configType2?.odometer_src
              }
            />
            <CustomInput
              type="number"
              placeholder="Fuel Source"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.fuel_src as number}
              name="configType2.fuel_src"
              errorMessage={errors.configType2?.fuel_src}
              isError={
                !!errors.configType2?.fuel_src &&
                !!touched.configType2?.fuel_src
              }
            />

            <CustomInput
              type="number"
              placeholder="No of Fuel Tank"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.no_of_fuel_tank as number}
              name="configType2.no_of_fuel_tank"
              errorMessage={errors.configType2?.no_of_fuel_tank}
              isError={
                !!errors.configType2?.no_of_fuel_tank &&
                !!touched.configType2?.no_of_fuel_tank
              }
            />

            <CustomInput
              type="number"
              placeholder="Primary Fuel Tank Capacity"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.primary_fuel_tank_capacity as number}
              name="configType2.primary_fuel_tank_capacity"
              errorMessage={errors.configType2?.primary_fuel_tank_capacity}
              isError={
                !!errors.configType2?.primary_fuel_tank_capacity &&
                !!touched.configType2?.primary_fuel_tank_capacity
              }
            />
            <CustomInput
              type="number"
              placeholder="Secondary Fuel Tank Capacity"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.secondary_fuel_tank_capacity as number}
              name="configType2.secondary_fuel_tank_capacity"
              errorMessage={errors.configType2?.secondary_fuel_tank_capacity}
              isError={
                !!errors.configType2?.secondary_fuel_tank_capacity &&
                !!touched.configType2?.secondary_fuel_tank_capacity
              }
            />
            <CustomInput
              type="number"
              placeholder="Def Available"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.def_available as number}
              name="configType2.def_available"
              errorMessage={errors.configType2?.def_available}
              isError={
                !!errors.configType2?.def_available &&
                !!touched.configType2?.def_available
              }
            />
            <CustomInput
              type="number"
              placeholder="Def Capacity"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType2.def_capacity as number}
              name="configType2.def_capacity"
              errorMessage={errors.configType2?.def_capacity}
              isError={
                !!errors.configType2?.def_capacity &&
                !!touched.configType2?.def_capacity
              }
            />
          </div>
        </div>
      </div>

      <div className={styles.accordionContainer}>
        <div>
          <div className={styles.accordionTitle}>Config Type 3</div>
          <div className={styles.inputSection}>
            <CustomInput
              type="number"
              placeholder="Events Enabled"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.events_enabled as number}
              name="configType3.events_enabled"
              errorMessage={errors.configType3?.events_enabled}
              isError={
                !!errors.configType3?.events_enabled &&
                !!touched.configType3?.events_enabled
              }
            />

            <CustomInput
              type="number"
              placeholder="Debounce"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.debounce as number}
              name="configType3.debounce"
              errorMessage={errors.configType3?.debounce}
              isError={
                !!errors.configType3?.debounce &&
                !!touched.configType3?.debounce
              }
            />
            <CustomInput
              type="number"
              placeholder="Vin Plug Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vin_plug_thr as number}
              name="configType3.vin_plug_thr"
              errorMessage={errors.configType3?.vin_plug_thr}
              isError={
                !!errors.configType3?.vin_plug_thr &&
                !!touched.configType3?.vin_plug_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="Vin Low Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vin_low_thr as number}
              name="configType3.vin_low_thr"
              errorMessage={errors.configType3?.vin_low_thr}
              isError={
                !!errors.configType3?.vin_low_thr &&
                !!touched.configType3?.vin_low_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="Vin Low Hyst"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vin_low_hyst as number}
              name="configType3.vin_low_hyst"
              errorMessage={errors.configType3?.vin_low_hyst}
              isError={
                !!errors.configType3?.vin_low_hyst &&
                !!touched.configType3?.vin_low_hyst
              }
            />
            <CustomInput
              type="number"
              placeholder="Vin Unplug Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vin_unplug_thr as number}
              name="configType3.vin_unplug_thr"
              errorMessage={errors.configType3?.vin_unplug_thr}
              isError={
                !!errors.configType3?.vin_unplug_thr &&
                !!touched.configType3?.vin_unplug_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="Vin Drain Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vin_drain_thr as number}
              name="configType3.vin_drain_thr"
              errorMessage={errors.configType3?.vin_drain_thr}
              isError={
                !!errors.configType3?.vin_drain_thr &&
                !!touched.configType3?.vin_drain_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="VBAT Low Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vbat_low_thr as number}
              name="configType3.vbat_low_thr"
              errorMessage={errors.configType3?.vbat_low_thr}
              isError={
                !!errors.configType3?.vbat_low_thr &&
                !!touched.configType3?.vbat_low_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="VBAT Low Hyst"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vbat_low_hyst as number}
              name="configType3.vbat_low_hyst"
              errorMessage={errors.configType3?.vbat_low_hyst}
              isError={
                !!errors.configType3?.vbat_low_hyst &&
                !!touched.configType3?.vbat_low_hyst
              }
            />

            {/* <CustomInput
              type="number"
              placeholder="Vin Delta Thr"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.vin_delta_thr as number}
              name="configType3.vin_delta_thr"
              errorMessage={errors.configType3?.vin_delta_thr}
              isError={
                !!errors.configType3?.vin_delta_thr &&
                !!touched.configType3?.vin_delta_thr
              }
            /> */}

            {/* <CustomInput
              type="number"
              placeholder="Alert Stop Till"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.alert_stop_till as number}
              name="configType3.alert_stop_till"
              errorMessage={errors.configType3?.alert_stop_till}
              isError={
                !!errors.configType3?.alert_stop_till &&
                !!touched.configType3?.alert_stop_till
              }
            /> */}

            <CustomInput
              type="number"
              placeholder="Engine On Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.engine_on_thr as number}
              name="configType3.engine_on_thr"
              errorMessage={errors.configType3?.engine_on_thr}
              isError={
                !!errors.configType3?.engine_on_thr &&
                !!touched.configType3?.engine_on_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="Engine Off Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.engine_off_thr as number}
              name="configType3.engine_off_thr"
              errorMessage={errors.configType3?.engine_off_thr}
              isError={
                !!errors.configType3?.engine_off_thr &&
                !!touched.configType3?.engine_off_thr
              }
            />
            {/* <CustomInput
              type="number"
              placeholder="Engine OnOff Hyst"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.engine_onoff_hyst as number}
              name="configType3.engine_onoff_hyst"
              errorMessage={errors.configType3?.engine_onoff_hyst}
              isError={
                !!errors.configType3?.engine_onoff_hyst &&
                !!touched.configType3?.engine_onoff_hyst
              }
            /> */}
            <CustomInput
              type="number"
              placeholder="Over Speed Threshold"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.over_speed_thr as number}
              name="configType3.over_speed_thr"
              errorMessage={errors.configType3?.over_speed_thr}
              isError={
                !!errors.configType3?.over_speed_thr &&
                !!touched.configType3?.over_speed_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="Over Speed Hyst"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.over_speed_hyst as number}
              name="configType3.over_speed_hyst"
              errorMessage={errors.configType3?.over_speed_hyst}
              isError={
                !!errors.configType3?.over_speed_hyst &&
                !!touched.configType3?.over_speed_hyst
              }
            />
            <CustomInput
              type="number"
              placeholder="ha_thr"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.ha_thr as number}
              name="configType3.ha_thr"
              errorMessage={errors.configType3?.ha_thr}
              isError={
                !!errors.configType3?.ha_thr && !!touched.configType3?.ha_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="hb_thr"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.hb_thr as number}
              name="configType3.hb_thr"
              errorMessage={errors.configType3?.hb_thr}
              isError={
                !!errors.configType3?.hb_thr && !!touched.configType3?.hb_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="rt_thr"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.rt_thr as number}
              name="configType3.rt_thr"
              errorMessage={errors.configType3?.rt_thr}
              isError={
                !!errors.configType3?.rt_thr && !!touched.configType3?.rt_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="spd_src_for_mob_immob"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.spd_src_for_mob_immob as number}
              name="configType3.spd_src_for_mob_immob"
              errorMessage={errors.configType3?.spd_src_for_mob_immob}
              isError={
                !!errors.configType3?.spd_src_for_mob_immob &&
                !!touched.configType3?.spd_src_for_mob_immob
              }
            />
            <CustomInput
              type="number"
              placeholder="immob_speed_thr"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.immob_speed_thr as number}
              name="configType3.immob_speed_thr"
              errorMessage={errors.configType3?.immob_speed_thr}
              isError={
                !!errors.configType3?.immob_speed_thr &&
                !!touched.configType3?.immob_speed_thr
              }
            />
            <CustomInput
              type="number"
              placeholder="immob_speed_hyst_time"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType3.immob_speed_hyst_time as number}
              name="configType3.immob_speed_hyst_time"
              errorMessage={errors.configType3?.immob_speed_hyst_time}
              isError={
                !!errors.configType3?.immob_speed_hyst_time &&
                !!touched.configType3?.immob_speed_hyst_time
              }
            />
          </div>
        </div>
      </div>

      <div className={styles.accordionContainer}>
        <div>
          <div className={styles.accordionTitle}>Config Type 4</div>
          <div className={styles.inputSection}>
            <CustomInput
              type="number"
              placeholder="client_id"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.client_id as number}
              name="configType4.client_id"
              errorMessage={errors.configType4?.client_id}
              isError={
                !!errors.configType4?.client_id &&
                !!touched.configType4?.client_id
              }
            />
            <CustomInput
              type="number"
              placeholder="mqtt_protocol_version"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.mqtt_protocol_version as number}
              name="configType4.mqtt_protocol_version"
              errorMessage={errors.configType4?.mqtt_protocol_version}
              isError={
                !!errors.configType4?.mqtt_protocol_version &&
                !!touched.configType4?.mqtt_protocol_version
              }
            />
            <CustomInput
              type="number"
              placeholder="pdp_context_id"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.pdp_context_id as number}
              name="configType4.pdp_context_id"
              errorMessage={errors.configType4?.pdp_context_id}
              isError={
                !!errors.configType4?.pdp_context_id &&
                !!touched.configType4?.pdp_context_id
              }
            />
            <CustomInput
              type="number"
              placeholder="keep_alive_time"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.keep_alive_time as number}
              name="configType4.keep_alive_time"
              errorMessage={errors.configType4?.keep_alive_time}
              isError={
                !!errors.configType4?.keep_alive_time &&
                !!touched.configType4?.keep_alive_time
              }
            />
            <CustomInput
              type="number"
              placeholder="clean_session"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.clean_session as number}
              name="configType4.clean_session"
              errorMessage={errors.configType4?.clean_session}
              isError={
                !!errors.configType4?.clean_session &&
                !!touched.configType4?.clean_session
              }
            />
            <CustomInput
              type="number"
              placeholder="packet_timeout"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.packet_timeout as number}
              name="configType4.packet_timeout"
              errorMessage={errors.configType4?.packet_timeout}
              isError={
                !!errors.configType4?.packet_timeout &&
                !!touched.configType4?.packet_timeout
              }
            />
            <CustomInput
              type="number"
              placeholder="retry_count"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.retry_count as number}
              name="configType4.retry_count"
              errorMessage={errors.configType4?.retry_count}
              isError={
                !!errors.configType4?.retry_count &&
                !!touched.configType4?.retry_count
              }
            />
            <CustomInput
              type="number"
              placeholder="timeout_notice"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.timeout_notice as number}
              name="configType4.timeout_notice"
              errorMessage={errors.configType4?.timeout_notice}
              isError={
                !!errors.configType4?.timeout_notice &&
                !!touched.configType4?.timeout_notice
              }
            />
            <CustomInput
              type="number"
              placeholder="will_enable"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.will_enable as number}
              name="configType4.will_enable"
              errorMessage={errors.configType4?.will_enable}
              isError={
                !!errors.configType4?.will_enable &&
                !!touched.configType4?.will_enable
              }
            />
            <CustomInput
              type="number"
              placeholder="will_qos"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.will_qos as number}
              name="configType4.will_qos"
              errorMessage={errors.configType4?.will_qos}
              isError={
                !!errors.configType4?.will_qos &&
                !!touched.configType4?.will_qos
              }
            />
            <CustomInput
              type="number"
              placeholder="will_retain"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.will_retain as number}
              name="configType4.will_retain"
              errorMessage={errors.configType4?.will_retain}
              isError={
                !!errors.configType4?.will_retain &&
                !!touched.configType4?.will_retain
              }
            />
            <CustomInput
              type="number"
              placeholder="recv_mode"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.recv_mode as number}
              name="configType4.recv_mode"
              errorMessage={errors.configType4?.recv_mode}
              isError={
                !!errors.configType4?.recv_mode &&
                !!touched.configType4?.recv_mode
              }
            />
            <CustomInput
              type="number"
              placeholder="send_mode"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.send_mode as number}
              name="configType4.send_mode"
              errorMessage={errors.configType4?.send_mode}
              isError={
                !!errors.configType4?.send_mode &&
                !!touched.configType4?.send_mode
              }
            />
            <CustomInput
              type="number"
              placeholder="view_mode"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.view_mode as number}
              name="configType4.view_mode"
              errorMessage={errors.configType4?.view_mode}
              isError={
                !!errors.configType4?.view_mode &&
                !!touched.configType4?.view_mode
              }
            />
            <CustomInput
              type="number"
              placeholder="ping_interval"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ping_interval as number}
              name="configType4.ping_interval"
              errorMessage={errors.configType4?.ping_interval}
              isError={
                !!errors.configType4?.ping_interval &&
                !!touched.configType4?.ping_interval
              }
            />
            <CustomInput
              type="number"
              placeholder="ssl_enable"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ssl_enable as number}
              name="configType4.ssl_enable"
              errorMessage={errors.configType4?.ssl_enable}
              isError={
                !!errors.configType4?.ssl_enable &&
                !!touched.configType4?.ssl_enable
              }
            />
            <CustomInput
              type="number"
              placeholder="ssl_cid"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ssl_cid as number}
              name="configType4.ssl_cid"
              errorMessage={errors.configType4?.ssl_cid}
              isError={
                !!errors.configType4?.ssl_cid && !!touched.configType4?.ssl_cid
              }
            />
            <CustomInput
              type="number"
              placeholder="ssl_version"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ssl_version as number}
              name="configType4.ssl_version"
              errorMessage={errors.configType4?.ssl_version}
              isError={
                !!errors.configType4?.ssl_version &&
                !!touched.configType4?.ssl_version
              }
            />
            <CustomInput
              type="number"
              placeholder="cipher_suite"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.cipher_suite as number}
              name="configType4.cipher_suite"
              errorMessage={errors.configType4?.cipher_suite}
              isError={
                !!errors.configType4?.cipher_suite &&
                !!touched.configType4?.cipher_suite
              }
            />
            <CustomInput
              type="number"
              placeholder="secure_level"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.secure_level as number}
              name="configType4.secure_level"
              errorMessage={errors.configType4?.secure_level}
              isError={
                !!errors.configType4?.secure_level &&
                !!touched.configType4?.secure_level
              }
            />
            <CustomInput
              type="number"
              placeholder="ignore_local_time"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ignore_local_time as number}
              name="configType4.ignore_local_time"
              errorMessage={errors.configType4?.ignore_local_time}
              isError={
                !!errors.configType4?.ignore_local_time &&
                !!touched.configType4?.ignore_local_time
              }
            />
            <CustomInput
              type="number"
              placeholder="negotiate_time"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.negotiate_time as number}
              name="configType4.negotiate_time"
              errorMessage={errors.configType4?.negotiate_time}
              isError={
                !!errors.configType4?.negotiate_time &&
                !!touched.configType4?.negotiate_time
              }
            />
            <CustomInput
              type="number"
              placeholder="sni"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.sni as number}
              name="configType4.sni"
              errorMessage={errors.configType4?.sni}
              isError={!!errors.configType4?.sni && !!touched.configType4?.sni}
            />
            <CustomInput
              type="number"
              placeholder="ignore_multi_cert_chain_verify"
              onChange={handleChange}
              onBlur={handleBlur}
              value={
                values.configType4.ignore_multi_cert_chain_verify as number
              }
              name="configType4.ignore_multi_cert_chain_verify"
              errorMessage={errors.configType4?.ignore_multi_cert_chain_verify}
              isError={
                !!errors.configType4?.ignore_multi_cert_chain_verify &&
                !!touched.configType4?.ignore_multi_cert_chain_verify
              }
            />
            <CustomInput
              type="number"
              placeholder="ignore_invalid_certsign"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ignore_invalid_certsign as number}
              name="configType4.ignore_invalid_certsign"
              errorMessage={errors.configType4?.ignore_invalid_certsign}
              isError={
                !!errors.configType4?.ignore_invalid_certsign &&
                !!touched.configType4?.ignore_invalid_certsign
              }
            />
            <CustomInput
              type="number"
              placeholder="dtls_enable"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.dtls_enable as number}
              name="configType4.dtls_enable"
              errorMessage={errors.configType4?.dtls_enable}
              isError={
                !!errors.configType4?.dtls_enable &&
                !!touched.configType4?.dtls_enable
              }
            />
            <CustomInput
              type="number"
              placeholder="ssl_ignore_check_item"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.ssl_ignore_check_item as number}
              name="configType4.ssl_ignore_check_item"
              errorMessage={errors.configType4?.ssl_ignore_check_item}
              isError={
                !!errors.configType4?.ssl_ignore_check_item &&
                !!touched.configType4?.ssl_ignore_check_item
              }
            />
            <CustomInput
              type="number"
              placeholder="mqtt_platform"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.mqtt_platform as number}
              name="configType4.mqtt_platform"
              errorMessage={errors.configType4?.mqtt_platform}
              isError={
                !!errors.configType4?.mqtt_platform &&
                !!touched.configType4?.mqtt_platform
              }
            />
            <CustomInput
              type="text"
              placeholder="mqtt_url"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.mqtt_url}
              name="configType4.mqtt_url"
              errorMessage={errors.configType4?.mqtt_url}
              isError={
                !!errors.configType4?.mqtt_url &&
                !!touched.configType4?.mqtt_url
              }
            />
            <CustomInput
              type="number"
              placeholder="mqtt_port"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.mqtt_port as number}
              name="configType4.mqtt_port"
              errorMessage={errors.configType4?.mqtt_port}
              isError={
                !!errors.configType4?.mqtt_port &&
                !!touched.configType4?.mqtt_port
              }
            />
            <CustomInput
              type="text"
              placeholder="username"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.username}
              name="configType4.username"
              errorMessage={errors.configType4?.username}
              isError={
                !!errors.configType4?.username &&
                !!touched.configType4?.username
              }
            />
            <CustomInput
              type="text"
              placeholder="password"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.configType4.password}
              name="configType4.password"
              errorMessage={errors.configType4?.password}
              isError={
                !!errors.configType4?.password &&
                !!touched.configType4?.password
              }
            />
          </div>
        </div>
      </div>

      <button type="submit" disabled={uploadConfigLoading} className="button">
        Upload Config
      </button>
    </form>
  );
};

export default TataFotaForm;
