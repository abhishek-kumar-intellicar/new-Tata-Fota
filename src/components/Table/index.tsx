import "@ag-grid-community/styles/ag-grid.css";
import "@ag-grid-community/styles/ag-theme-quartz.css";
import React, { useMemo } from "react";
import { ClientSideRowModelModule } from "@ag-grid-community/client-side-row-model";
import { ModuleRegistry } from "@ag-grid-community/core";
import { CsvExportModule } from "@ag-grid-community/csv-export";
import { AgGridReact } from "@ag-grid-community/react";
import styles from "./table.module.scss";
import SkeletonLoader from "../SkeletonLoader";

import type {
  ColDef,
  CellValueChangedEvent,
  RowDoubleClickedEvent,
} from "@ag-grid-community/core";

interface Props {
  colDefs: ColDef[];
  keyColumn?: string;
  rowData: unknown[];
  loading?: boolean;
  className?: string;
  gridTheme?: string;
  isDarkMode?: boolean;
  onRowDoubleClick?: (event: RowDoubleClickedEvent) => void;
  onCellValueChanged?: (event: CellValueChangedEvent) => void;
  enableHorizontalScroll?: boolean;
  pagination?: boolean;
  /** When true, grid height follows row count (no fixed height). */
  domLayoutAutoHeight?: boolean;
  /** If provided, overrides parent height (default: 100%). Ignored when domLayoutAutoHeight=true */
  height?: number | string;
}

ModuleRegistry.registerModules([ClientSideRowModelModule, CsvExportModule]);

export const AgGridDataTable = React.forwardRef<AgGridReact, Props>(
  (
    {
      gridTheme = "ag-theme-quartz",
      isDarkMode = false,
      className = "",
      colDefs = [],
      rowData = [],
      loading = false,
      keyColumn,
      onRowDoubleClick,
      onCellValueChanged,
      enableHorizontalScroll,
      pagination = true,
      domLayoutAutoHeight = false,
      height,
    },
    ref,
  ) => {
    const skeletonColumnCount = Math.max(colDefs.length, 3);
    const skeletonRows = 6;

    const defaultColDef: ColDef = useMemo(
      () => ({
        filter: true,
        floatingFilter: false,
        sortable: true,
        resizable: true,
        suppressHeaderMenuButton: true,
        suppressHeaderFilterButton: false,
        // filterParams: {
        //   buttons: ["reset", "apply"],
        //   closeOnApply: true,
        // },
        ...(enableHorizontalScroll ? {} : { flex: 1 }),
      }),
      [enableHorizontalScroll],
    );

    const getRowId = useMemo(
      () =>
        keyColumn
          ? (params: { data: unknown }) =>
              String(
                (params.data as Record<string, unknown> | null | undefined)?.[
                  keyColumn
                ] ?? "",
              )
          : undefined,
      [keyColumn],
    );

    const themeClass = `${gridTheme}${isDarkMode ? "-dark" : ""}`;

    return (
      <div
        className={`${themeClass} ${styles.tableRoot} ${className}`}
        style={{
          height: domLayoutAutoHeight ? "auto" : (height ?? "100%"),
          width: "100%",
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {loading ? (
          <div className={styles.tableSkeleton}>
            <div className={styles.skeletonFilters}>
              {Array.from({ length: skeletonColumnCount }).map((_, index) => (
                <SkeletonLoader
                  key={`filter-${index}`}
                  height="36px"
                  className={styles.skeletonBlock}
                />
              ))}
            </div>

            <div className={styles.skeletonBody}>
              {Array.from({ length: skeletonRows }).map((_, rowIndex) => (
                <div key={`row-${rowIndex}`} className={styles.skeletonRow}>
                  {Array.from({ length: skeletonColumnCount }).map(
                    (_, cellIndex) => (
                      <SkeletonLoader
                        key={`cell-${rowIndex}-${cellIndex}`}
                        height="36px"
                        className={styles.skeletonBlock}
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <AgGridReact
            ref={ref}
            getRowId={getRowId}
            rowData={rowData}
            columnDefs={colDefs}
            defaultColDef={defaultColDef}
            containerStyle={{ height: "100%", width: "100%" }}
            enableCellTextSelection
            domLayout={domLayoutAutoHeight ? "autoHeight" : undefined}
            pagination={pagination}
            {...(pagination
              ? {
                  paginationPageSize: 10,
                  paginationPageSizeSelector: [10, 20, 50, 100],
                }
              : {})}
            localeText={{ noRowsToShow: "No Data" }}
            onRowDoubleClicked={onRowDoubleClick}
            onCellValueChanged={onCellValueChanged}
            // headerHeight={52}
            // groupHeaderHeight={40}
            // rowHeight={48}
          />
        )}
      </div>
    );
  },
);

AgGridDataTable.displayName = "AgGridDataTable";
