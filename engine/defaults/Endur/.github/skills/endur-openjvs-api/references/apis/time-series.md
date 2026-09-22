# TimeSeries

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TimeSeries extends java.lang.Object`

This class provides functionality for analysing time series

## Constructors

### `TimeSeries`

```java
public TimeSeries()
```

No description documented.

## Methods

### `loadDataConfig`

```java
public static Table loadDataConfig() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataConfig`

```java
public static Table loadDataConfig(int active_only) throws OException
```

Loads Time Series Data Configuration. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- active_only - non-zero loads only active configuration entries. zero loads all configuration entries.

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(1); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `generateCurrentData`

```java
public static Table generateCurrentData() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TSERIES_GenerateCurrentData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table time_series_data; time_series_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(time_series_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data\n"); Util.exitFail(); } if (TimeSeries.saveData(time_series_data) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data\n"); time_series_data.destroy(); Util.exitFail(); } time_series_data.destroy(); Util.exitSucceed(); } }

### `generateCurrentData`

```java
public static Table generateCurrentData( Table data_cfg) throws OException
```

Compute current values for entries in specified time series data configuration(s). If data_cfg is not specified, then the current values for all active entries in Time Series Data configuration are computed. This is equivalent to the View>Current Data menu item on the Time Series Data Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_cfg - table representing time series data configuration, generally the output of loadDataConfig (). See loadDataConfig () for a description of the format of this table. This argument is only available in V53R1 and later. In V50 and below, the function takes no arguments.

**Throws**
- OException

**AvsFunction:** TSERIES_GenerateCurrentData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table time_series_data, data_cfg; data_cfg = TimeSeries.loadDataConfig(); time_series_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(time_series_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data\n"); Util.exitFail(); } if (TimeSeries.saveData(time_series_data) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data\n"); time_series_data.destroy(); Util.exitFail(); } time_series_data.destroy(); Util.exitSucceed(); } }

### `generateCurrentDataForAnalysisConfig`

```java
public static Table generateCurrentDataForAnalysisConfig(int analysis_cfg_id) throws OException
```

Generates Time Series data for the specified Time Series Analysis Configuration for the current date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID number of Time Series Analysis Configuration

**Throws**
- OException

**AvsFunction:** TSERIES_GenerateCurrentDataForAnalysisConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, tsd, returns = Util.NULL_TABLE; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); tsd = TimeSeries.generateCurrentDataForAnalysisConfig(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Generate Current Data For " + tsa_name + "\n"); continue; } if (TimeSeries.saveData(tsd) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data for " + tsa_name + "\n"); tsd.destroy(); continue; } tsd.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `generateCurrentDataForAnalysisConfig`

```java
public static Table generateCurrentDataForAnalysisConfig(java.lang.String analysis_cfg_name) throws OException
```

Generates Time Series data for the specified Time Series Analysis Configuration for the current date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - the name of the analysis configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_GenerateCurrentDataForAnalysisConfigByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, tsd, returns = Util.NULL_TABLE; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); tsd = TimeSeries.generateCurrentDataForAnalysisConfig(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Generate Current Data For " + tsa_name + "\n"); continue; } if (TimeSeries.saveData(tsd) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data for " + tsa_name + "\n"); tsd.destroy(); continue; } tsd.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `loadData`

```java
public static Table loadData() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TSERIES_LoadData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadData`

```java
public static Table loadData(int sample_freq) throws OException
```

Loads the saved Time Series Data from the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sample_freq - (optional, default=1)

**Throws**
- OException

**AvsFunction:** TSERIES_LoadData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadData(1); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataForDates`

```java
public static Table loadDataForDates(int from_date, int to_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_date -
- to_date -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataForDates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date, date); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataForDates`

```java
public static Table loadDataForDates(int from_date, int to_date, int sample_freq) throws OException
```

Loads the Time Series Data for a given date range. This is equivalent to Time Series>View Saved Data menu item on Market Manager main screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_date - The julian date specifying the start of the date range.
- to_date - The julian date specifying the end of the date range.
- sample_freq - (optional, default=1)

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataForDates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date, date, 1); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataForDates`

```java
public static Table loadDataForDates(java.lang.String from_date_str, java.lang.String to_date_str) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_date_str -
- to_date_str -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataForStringDates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date_str, date_str); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataForDates`

```java
public static Table loadDataForDates(java.lang.String from_date_str, java.lang.String to_date_str, int sample_freq) throws OException
```

Loads the Time Series Data for a given date range. This is equivalent to Time Series>View Saved Data menu item on Market Manager main screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_date_str - The date string specifying the start of the date range.
- to_date_str - The date string specifying the end of the date range.
- sample_freq - (optional, default=1)

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataForStringDates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date_str, date_str, 1); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataForLatestNObservations`

```java
public static Table loadDataForLatestNObservations(int num_observations) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- num_observations -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataForLatestNObservations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadDataForLatestNObservations(1); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadDataForLatestNObservations`

```java
public static Table loadDataForLatestNObservations(int num_observations, int sample_freq) throws OException
```

Loads the saved Time Series Data limiting the number of data values per Time Series entry. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- num_observations - The number of observations for which data is to be loaded.
- sample_freq - (optional, default=1)

**Throws**
- OException

**AvsFunction:** TSERIES_LoadDataForLatestNObservations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadDataForLatestNObservations(1, 1); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }

### `saveData`

```java
public static int saveData( Table time_series_data) throws OException
```

Saves the specified Time Series Data to the database. Security privileges are required to save Time Series Data to the database, specifically: TIME_SERIES_SAVE_DATA (24010) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- time_series_data - table containing time series data values. See generateCurrentData () for format of data table.

**Throws**
- OException

**AvsFunction:** TSERIES_SaveData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_cfg, tseries_data; data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadUniversalForObjects(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Universal Time Series Data\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadUniversalForObjects`

```java
public static int loadUniversalForObjects() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TSERIES_LoadUniversalForObjects

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_cfg, tseries_data; data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadUniversalForObjects() == 0){ OConsole.oprint("ERROR: Unable to Load Universal Time Series Data\n"); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadUniversalForObjects`

```java
public static int loadUniversalForObjects( Table data_cfg) throws OException
```

Loads into memory the Universal dataset for all indexes and volatilities used in the Time Series Data configuration. If data_cfg is specified, then only the objects for the specified time series entries are processed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_cfg - table containing data configuration for time series entries. See loadDataConfig () for format of table.

**Throws**
- OException

**AvsFunction:** TSERIES_LoadUniversalForObjects

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_cfg, tseries_data; data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadUniversalForObjects(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Universal Time Series Data\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadCloseForObjects`

```java
public static int loadCloseForObjects(int date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadCloseForObjects

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadCloseForObjects`

```java
public static int loadCloseForObjects(int date, Table data_cfg) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date -
- data_cfg -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadCloseForObjects

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadCloseForObjects`

```java
public static int loadCloseForObjects(int date, Table data_cfg, int closing_dataset_id) throws OException
```

Loads the Closing dataset for all indexes and volatilities used in the Time Series Data configuration for the specified date. If data_cfg is not specified, then the closing datasets for all indexes and volatilities for all active entries in Time Series Data configuration are loaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - julian date to load closing data for
- data_cfg - table containing data configuration for time series entries. See loadDataConfig () for format of table.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** TSERIES_LoadCloseForObjects

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date, data_cfg, 0) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadCloseForObjects`

```java
public static int loadCloseForObjects(java.lang.String date_str) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date_str -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadCloseForObjectsGivenStringDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadCloseForObjects`

```java
public static int loadCloseForObjects(java.lang.String date_str, Table data_cfg) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date_str -
- data_cfg -

**Throws**
- OException

**AvsFunction:** TSERIES_LoadCloseForObjectsGivenStringDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `loadCloseForObjects`

```java
public static int loadCloseForObjects(java.lang.String date_str, Table data_cfg, int closing_dataset_id) throws OException
```

Loads the Closing dataset for all indexes and volatilities used in the Time Series Data configuration for the specified date. If data_cfg is not specified, then the closing datasets for all indexes and volatilities for all active entries in Time Series Data configuration are loaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date_str - date to load closing data for
- data_cfg - table containing data configuration for time series entries. See loadDataConfig () for format of table.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** TSERIES_LoadCloseForObjectsGivenStringDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg, 0) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }

### `analysisListAllConfigurations`

```java
public static Table analysisListAllConfigurations() throws OException
```

Loads all the defined Time Series Analysis configurations from the database. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisListAllConfigurations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisValues`

```java
public static Table analysisValues(int analysis_cfg_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisValues

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisValues`

```java
public static Table analysisValues(int analysis_cfg_id, int compute_missing_values) throws OException
```

Returns the historical values for the specified Time Series Analysis configuration. This is equivalent to the View>Historical Values>List menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID of time series analysis configuration
- compute_missing_values - flag indicating whether values for missing time series data should be computed (based on Missing Data Method for configuration): 0: do not compute missing data 1: compute missing data

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisValues

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisValues`

```java
public static Table analysisValues(java.lang.String analysis_cfg_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisValuesByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisValues`

```java
public static Table analysisValues(java.lang.String analysis_cfg_name, int compute_missing_values) throws OException
```

Returns the historical values for the specified Time Series Analysis configuration. This is equivalent to the View>Historical Values>List menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - name of time series analysis configuration
- compute_missing_values - flag indicating whether values for missing time series data should be computed (based on Missing Data Method for configuration): 0: do not compute missing data 1: compute missing data

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisValuesByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisValuesStatistics`

```java
public static Table analysisValuesStatistics(int analysis_cfg_id) throws OException
```

Calculates various statistics for the saved time series values for the specified Time Series Analysis Configuration. As a prerequisite, Time Series Analysis Configurations must exist. This is equivalent to the View>Historical Values>Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID for Time Series Analysis Configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisValuesStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValuesStatistics(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisValuesStatistics`

```java
public static Table analysisValuesStatistics(java.lang.String analysis_cfg_name) throws OException
```

Calculates various statistics for the saved time series values for the specified Time Series Analysis Configuration. As a prerequisite, Time Series Analysis Configuration must exist. This function is equivalent to the View>Historical Values>List menu item on the Time Series Analysis Configuration screen. flag indicating whether values for missing time series data should be computed (based on Missing Data Method for configuration): 0: do not compute missing data 1: compute missing data MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - Name of time series analysis configuration

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisValuesStatisticsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValuesStatistics(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisReturns`

```java
public static Table analysisReturns(int analysis_cfg_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisReturns

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisReturns`

```java
public static Table analysisReturns(int analysis_cfg_id, int compute_missing_values) throws OException
```

Computes returns for time series entries for specified Time Series Analysis Configuration. This is equivalent to the View>Returns>List menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID of time series analysis configuration
- compute_missing_values - flag indicating whether values for missing time series data should be computed (based on Missing Data Method for configuration): 0: do not compute missing data 1: compute missing data

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisReturns

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisReturns`

```java
public static Table analysisReturns(java.lang.String analysis_cfg_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisReturnsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisReturns`

```java
public static Table analysisReturns(java.lang.String analysis_cfg_name, int compute_missing_values) throws OException
```

Computes returns for time series entries for specified Time Series Analysis Configuration. This is equivalent to the View>Returns>List menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - Name of time series analysis configuration
- compute_missing_values - flag indicating whether values for missing time series data should be computed (based on Missing Data Method for configuration): 0: do not compute missing data 1: compute missing data

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisReturnsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_name, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisReturnsStatistics`

```java
public static Table analysisReturnsStatistics(int analysis_cfg_id) throws OException
```

Calculates various statistics for the time series returns for the specified Time Series Analysis Configuration. As a prerequisite, Time Series Analysis Configuration(s) must exist. This is equivalent to the View>Returns>Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID for Time Series Analysis Configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisReturnsStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturnsStatistics(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns Stats for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisReturnsStatistics`

```java
public static Table analysisReturnsStatistics(java.lang.String analysis_cfg_name) throws OException
```

Calculates various statistics for the time series returns for the specified Time Series Analysis Configuration. As a prerequisite, Time Series Analysis Configuration(s) must exist. This is equivalent to the View>Returns>Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - Name for Time Series Analysis Configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisReturnsStatisticsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturnsStatistics(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns Stats for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilities`

```java
public static Table analysisVolatilities(int analysis_cfg_id) throws OException
```

Computes volatilities for the specified Time Series Analysis configuration. This is equivalent to the View>Volatilities>Values menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - The id number of the Time Series Analysis configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilities(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatilities for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilities`

```java
public static Table analysisVolatilities(java.lang.String analysis_cfg_name) throws OException
```

Computes volatilities for the specified Time Series Analysis configuration. This is equivalent to the View>Volatilities>Values menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - The name of the Time Series Analysis configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilitiesByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilities(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatilities for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilitiesStatistics`

```java
public static Table analysisVolatilitiesStatistics(int analysis_cfg_id) throws OException
```

Computes the volatility statistics for the specified Time Series Analysis Configuration. As a prerequisite, Time Series Analysis Configuration must exist. This is equivalent to the View>Volatilities>Values menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID for Time Series Analysis Configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilitiesStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilitiesStatistics(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatility Statistics for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilitiesStatistics`

```java
public static Table analysisVolatilitiesStatistics(java.lang.String analysis_cfg_name) throws OException
```

Computes the volatility statistics for the specified Time Series Analysis Configuration. As a prerequisite, Time Series Analysis Configuration must exist. Only valid for Analysis configurations whose Volatility Calculation Method is GARCH. This is equivalent to the View>Volatilities>Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - Name for Time Series Analysis Configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilitiesStatisticsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilitiesStatistics(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatility Statistics for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisCorrelations`

```java
public static Table analysisCorrelations(int analysis_cfg_id) throws OException
```

Computes correlations between time series entries for specified Time Series Analysis Configuration This is equivalent to the View>Correlations>Matrix menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - The id number of the Time Series Analysis configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelations(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisCorrelations`

```java
public static Table analysisCorrelations(java.lang.String analysis_cfg_name) throws OException
```

Computes correlations between time series entries for specified Time Series Analysis Configuration This is equivalent to the View>Correlations>Matrix menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - The name of the Time Series Analysis configuration.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisCorrelationsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelations(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilityDestinations`

```java
public static Table analysisVolatilityDestinations(int analysis_cfg_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilityDestinations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilityDestinations`

```java
public static Table analysisVolatilityDestinations(int analysis_cfg_id, int include_inactive) throws OException
```

The new parameter int include_inactive determines whether gridpoints which are inactive on the curve will be included in the return table This is equivalent to the View> Volatilities > Destinations menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - id of the time series analysis configuration
- include_inactive -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilityDestinations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilityDestinations`

```java
public static Table analysisVolatilityDestinations(java.lang.String analysis_cfg_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilityDestinationsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisVolatilityDestinations`

```java
public static Table analysisVolatilityDestinations(java.lang.String analysis_cfg_name, int include_inactive) throws OException
```

The new parameter int include_inactive determines whether gridpoints which are inactive on the curve will be included in the return table This is equivalent to the View > Volatilities > Destinations menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - Name of time series analysis configuration include_inactive determines whether gridpoints which are inactive on the curve will be included in the return table. Value 0 or 1
- include_inactive -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisVolatilityDestinationsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisCorrelationDestinations`

```java
public static Table analysisCorrelationDestinations(int analysis_cfg_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisCorrelationDestinations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisCorrelationDestinations`

```java
public static Table analysisCorrelationDestinations(int analysis_cfg_id, int include_inactive) throws OException
```

The new parameter int include_inactive determines whether gridpoints which are inactive on the curve will be included in the return table This is equivalent to the View > Correlations > Destinations menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - ID of time series analysis configuration The new parameter int include_inactive determines whether gridpoints which are inactive on the curve will be included in the return table. Value 0 or 1
- include_inactive -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisCorrelationDestinations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisCorrelationDestinations`

```java
public static Table analysisCorrelationDestinations(java.lang.String analysis_cfg_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisCorrelationDestinationsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisCorrelationDestinations`

```java
public static Table analysisCorrelationDestinations(java.lang.String analysis_cfg_name, int include_inactive) throws OException
```

Determines the target correlation grid point which will hold the computed correlation between two time series entries in the specified analysis configuration. This is equivalent to the View > Correlations >Destinations menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - Name of time series analysis configuration
- include_inactive -

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisCorrelationDestinationsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_name, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisSaveDatasets`

```java
public static int analysisSaveDatasets(int analysis_cfg_id) throws OException
```

Generates and saves the datasets from a Time Series Analysis configuration to the database. There are three data sets:Volatility, Correlation, and Historical Simulation. Any existing datasets are replaced. There is only one Historical Simulation dataset for each TSA configuration, and it is named after the TSA configuration from which it was created. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90) to save universal volatilities and correlations. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95) to save closing volatilities and correlations. This is equivalent to the Time Series>Save Analysis Datasets menu item on the Market Manager main screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_id - The id number of the Time Series Analysis configuration for which datasets are to be saved.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisSaveDatasets

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); if (TimeSeries.analysisSaveDatasets(tsa_id) == 0){ OConsole.oprint("ERROR: Failed to Save Dataset for " + tsa_name + "\n"); continue; } } tsa_list.destroy(); Util.exitSucceed(); } }

### `analysisSaveDatasets`

```java
public static int analysisSaveDatasets(java.lang.String analysis_cfg_name) throws OException
```

Generates and saves the datasets from a Time Series Analysis configuration to the database. There are three data sets:Volatility, Correlation, and Historical Simulation. Any existing datasets are replaced. There is only one Historical Simulation dataset for each TSA configuration, and it is named after the TSA configuration from which it was created. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90) to save universal volatilities and correlations. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95) to save closing volatilities and correlations. This is equivalent to the Time Series>Save Analysis Datasets menu item on the Market Manager main screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- analysis_cfg_name - The name of the Time Series Analysis configuration for which datasets are to be saved.

**Throws**
- OException

**AvsFunction:** TSERIES_AnalysisSaveDatasetsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); if (TimeSeries.analysisSaveDatasets(tsa_name) == 0){ OConsole.oprint("ERROR: Failed to Save Dataset for " + tsa_name + "\n"); continue; } } tsa_list.destroy(); Util.exitSucceed(); } }

### `exportDataConfigs`

```java
public static int exportDataConfigs(java.lang.String config_name) throws OException
```

Exports time series data configurations to a text file. This function can be used to export TSD configurations from one Endur/Findur database to a text file that can then be used with importDataConfigs for importing into another database. See importDataConfigs for details on importing TSD configurations from a text file. This is equivalent to the Time Series>Export>Data Configuration menu item accessible from the Market Manager main screen. A pointer to a table with a list of TSD configurations to be exported. The table must have two columns: "config id"(COL_TYPE_ENUM.COL_INT) and "config name" (COL_TYPE_ENUM.COL_STRING). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored.

**Throws**
- OException

**AvsFunction:** TSERIES_ExportTSDForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.exportDataConfigs("All TS Data Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Data Configuration\n"); } } }

### `exportDataConfigs`

```java
public static int exportDataConfigs( Table file_names, Table tsa_list) throws OException
```

Exports time series data configurations to a text file. The export file and the TSD configurations to be exported are specified within the TSD configuration Export Configuration indicated by config_name. This function can be used to export TSD configurations from one system database to a text file that can then be used with importDataConfigs for importing into another database. See importDataConfigs for details on importing TSD configurations from a text file. This is equivalent to the Time Series>Export>Data Configuration menu item on the Market Manager main screen. The name of a saved TSD configuration Export Configuration. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- tsa_list -

**Throws**
- OException

**AvsFunction:** TSERIES_ExportTSD

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, config_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); config_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(config_list, "tsd_id, tsd_name", "tseries_data_cfg", "tsd_id > 0"); if (TimeSeries.exportDataConfigs(t, config_list) == 0){ OConsole.oprint("ERROR exporting Time Series Data Configuration\n"); } } }

### `exportAnalysisConfigs`

```java
public static int exportAnalysisConfigs(java.lang.String config_name) throws OException
```

Exports time series analysis configurations to a text file. This function can be used to export TSA configurations from one Endur/Findur database to a text file that can then be used with importAnalysisConfigs for importing into another database. See importAnalysisConfigs for details on importing TSA configurations from a text file. This is equivalent to the Time Series>Export>Analysis Configurations menu item on the Market Manager main screen. A pointer to a table that contains the full path and filename of the export's destination file. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored. A pointer to a table with a list of TSA configurations to be exported. The table must have two columns: "config id"(COL_TYPE_ENUM.COL_INT) and "config name" (COL_TYPE_ENUM.COL_STRING). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** TSERIES_ExportTSAForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.exportAnalysisConfigs("All TS Analysis Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Analysis Configurations\n"); } } }

### `exportAnalysisConfigs`

```java
public static int exportAnalysisConfigs( Table file_names, Table tsa_list) throws OException
```

Exports time series analysis configurations to a text file. The export file and the TSA configurations to be exported are specified within the TSA configuration Export Configuration indicated by config_name. This function can be used to export TSA configurations from one Endur/Findur database to a text file that can then be used with importAnalysisConfigs for importing into another database. See importAnalysisConfigs for details on importing TSA configurations from a text file. This is equivalent to the Time Series>Export>Analysis Configurations menu item on the Market Manager main screen. The name of a saved TSA configuration Export Configuration. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- tsa_list -

**Throws**
- OException

**AvsFunction:** TSERIES_ExportTSA

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, tsa_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); tsa_list = TimeSeries.analysisListAllConfigurations(); if (TimeSeries.exportAnalysisConfigs(t, tsa_list) == 0){ OConsole.oprint("ERROR exporting Time Series Analysis Configurations\n"); } } }

### `importDataConfigs`

```java
public static int importDataConfigs(java.lang.String config_name) throws OException
```

Imports time series data configurations from one or more text files. This function can be used to import TSD configurations from text files that were created using exportDataConfigs . See exportDataConfigs for details on exporting TSD configurations to a text file. Requires security permission TIME_SERIES_SAVE_CFG (24000) to save data configuration entries. This is equivalent to the Time Series>Import>Data Configuration menu item accessible from the Market Manager main screen A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). A pointer to a table. The structure and contents are ignored. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** TSERIES_ImportTSDForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.importDataConfigs ("All TS Data Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Data Configuration entries\n"); } } }

### `importDataConfigs`

```java
public static int importDataConfigs( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** TSERIES_ImportTSD

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t) == 0){ OConsole.oprint("ERROR importing Time Series Data Configuration\n"); } } }

### `importDataConfigs`

```java
public static int importDataConfigs( Table file_names, Table tsa_list) throws OException
```

Imports time series data configurations from one or more text files. The files to be imported are specified within the TSD configuration Import Configuration indicated by config_name. This function can be used to import TSD configurations from text files that were created using exportDataConfigs . See exportDataConfigs for details on exporting TSD configurations to a text file. Requires security permission TIME_SERIES_SAVE_CFG (24000) to save data configuration entries. This is equivalent to the Time Series>Import>Data Configuration menu item accessible from the Market Manager main screen The name of a saved TSD configuration Import Configuration. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- tsa_list -

**Throws**
- OException

**AvsFunction:** TSERIES_ImportTSD

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t, tsa_list) == 0){ OConsole.oprint("ERROR importing Time Series Data Configuration\n"); } } }

### `importAnalysisConfigs`

```java
public static int importAnalysisConfigs(java.lang.String config_name) throws OException
```

Imports time series analysis configurations from one or more specified text files. This function can be used to import TSA configurations from text files that were created using exportAnalysisConfigs . See exportAnalysisConfigs for details on exporting TSA configurations to a text file. This is equivalent to the Time Series>Import>Analysis Configurations menu item accessible from the Market Manager main screen. A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). A pointer to a table. The structure and contents are ignored. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** TSERIES_ImportTSAForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.importAnalysisConfigs ("All TS Analysis Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Analysis Configurations\n"); } } }

### `importAnalysisConfigs`

```java
public static int importAnalysisConfigs( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** TSERIES_ImportTSA

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t) == 0){ OConsole.oprint("ERROR importing Time Series Analysis Configurations\n"); } } }

### `importAnalysisConfigs`

```java
public static int importAnalysisConfigs( Table file_names, Table tsa_list) throws OException
```

Imports time series analysis configurations from one or more specified text files. The files to be imported are specified within the TSA configuration Import Configuration indicated by config_name. This function can be used to import TSA configurations from text files that were created using exportAnalysisConfigs . See exportAnalysisConfigs for details on exporting TSA configurations to a text file. This is equivalent to the Time Series>Import>Data Configuration menu item accessible from the Market Manager main screen. The name of a saved TSA configuration Import Configuration. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- tsa_list -

**Throws**
- OException

**AvsFunction:** TSERIES_ImportTSA

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t, tsa_list) == 0){ OConsole.oprint("ERROR importing Time Series Analysis Configurations\n"); } } }

### `computeValueStatistics`

```java
public static Table computeValueStatistics( Table values) throws OException
```

Computes data value statistics for time series entries included in specified time series data values table This is equivalent to the View > Historical Values > Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- values - Table of time series data values, with the following columns: tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeValueStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns, val_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } val_stats = TimeSeries.computeValueStatistics(returns); if (Table.isTableValid(val_stats) == 0){ OConsole.oprint("Warning: Unable to compute values stats for " + tsa_name + "\n"); returns.destroy(); continue; } file_name = "TSERIES-VALUES-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeReturns`

```java
public static Table computeReturns( Table values) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- values -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeReturns

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeGARCHVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "GARCH-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeReturns`

```java
public static Table computeReturns( Table values, int returns_interval) throws OException
```

Computes returns for time series entries included in specified time series data values table. This is equivalent to the View > Returns > List menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- values - Table of time series data values, with the following columns: - tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID - name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name - save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on - value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents - value (COL_TYPE_ENUM.COL_DOUBLE): data value returns_interval - interval used in determine the prior value (default is 1)
- returns_interval -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeReturns

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeGARCHVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "GARCH-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeReturnsStatistics`

```java
public static Table computeReturnsStatistics( Table returns) throws OException
```

Computes returns statistics for time series entries included in specified time series returns table This is equivalent to the View > Returns > Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeReturnsStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, return_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } return_stats = TimeSeries.computeReturnsStatistics(returns); if (Table.isTableValid(return_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "RETURNS-STATS-" + tsa_name + ".txt"; return_stats.printTableDumpToFile(file_name); hist_values.destroy(); return_stats.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeSMAVolatilities`

```java
public static Table computeSMAVolatilities( Table returns) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeSMAVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeSMAVolatilities`

```java
public static Table computeSMAVolatilities( Table returns, int time_horizon) throws OException
```

Computes volatilities using the Simple Moving Average (SMA) method for time series entries included in specified time series returns table. This is equivalent to the View > Volatilities > Values menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- time_horizon - volatility time horizon (default is 1 day)

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeSMAVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns, 1); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilities`

```java
public static Table computeEWMAVolatilities( Table returns) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilities`

```java
public static Table computeEWMAVolatilities( Table returns, int time_horizon) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -
- time_horizon -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilities`

```java
public static Table computeEWMAVolatilities( Table returns, int time_horizon, double decay_factor) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -
- time_horizon -
- decay_factor -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilities`

```java
public static Table computeEWMAVolatilities( Table returns, int time_horizon, double decay_factor, int compute_mean) throws OException
```

Computes volatilities using the Exponentially Weighted Mean Average (EWMA) method for time series entries included in specified time series returns table This is equivalent to the View > Volatilities > Values menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry IDname (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- time_horizon - volatility time horizon (default is 1 day)
- decay_factor - EWMA decay value
- compute_mean - indicates whether or not to compute mean 0: don't compute mean (set mean to 0) <>0: compute mean

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilitiesUsingMLE`

```java
public static Table computeEWMAVolatilitiesUsingMLE( Table returns) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilitiesUsingMLE

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilitiesUsingMLE`

```java
public static Table computeEWMAVolatilitiesUsingMLE( Table returns, int time_horizon) throws OException
```

Computes volatilities using the Exponentially Weighted Mean Average (EWMA) method with Maximum Likelihood Estimation (MLE) Optimization for time series entries included in specified time series returns table. This is equivalent to the View > Volatilities > Values menu item on the Time Series Analysis Configuration screen. volatility time horizon (default is 1 day) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- time_horizon -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilitiesUsingMLE

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMAVolatilityStatistics`

```java
public static Table computeEWMAVolatilityStatistics( Table values, Table returns) throws OException
```

Computes statistics for volatilities using the Exponentially Weighted Mean Average (EWMA) method with Maximum Likelihood Estimation (MLE) Optimization for time series entries included in specified time series returns table This is equivalent to the View > Volatilities > Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- values - Table of time series data values, with the following columns:tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data valueprior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMAVolatilityStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeEWMAVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "EWMA-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeGARCHVolatilities`

```java
public static Table computeGARCHVolatilities( Table returns) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeGARCHVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest, returns, ewma_vol = Util.NULL_TABLE, ewma_cor, garch_vol; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } garch_vol = TimeSeries.computeGARCHVolatilities(returns); if (Table.isTableValid(garch_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeGARCHVolatilities`

```java
public static Table computeGARCHVolatilities( Table returns, int time_horizon) throws OException
```

Computes volatilities using the GARCH(1,1) method for time series entries included in specified time series returns table. This is equivalent to the View > Volatilities > Values menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior dayreturns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- time_horizon - volatility time horizon (default is 1 day)

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeGARCHVolatilities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest, returns, ewma_vol = Util.NULL_TABLE, ewma_cor, garch_vol; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } garch_vol = TimeSeries.computeGARCHVolatilities(returns, 1); if (Table.isTableValid(garch_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeGARCHVolatilityStatistics`

```java
public static Table computeGARCHVolatilityStatistics( Table values, Table returns) throws OException
```

Computes statistics for volatilities using the GARCH(1,1) method for time series entries included in specified time series returns table. This is equivalent to the View > Volatilities > Statistics menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- values - Table of time series data values, with the following columns:tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry IDname (COL_TYPE_ENUM.COL_STRING): Time Series Entry Namesave_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved onvalue_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeGARCHVolatilityStatistics

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeGARCHVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "GARCH-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeSMACorrelations`

```java
public static Table computeSMACorrelations( Table returns) throws OException
```

Computes correlations using the Simple Moving Average (SMA) method for time series entries included in specified time series returns table This is equivalent to the View > Correlations > Matrix menu item on the Time Series Analysis Configuration screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry representsvalue (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior dayreturns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeSMACorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMACorrelations`

```java
public static Table computeEWMACorrelations( Table returns) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMACorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMACorrelations`

```java
public static Table computeEWMACorrelations( Table returns, double decay_factor) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -
- decay_factor -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMACorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMACorrelations`

```java
public static Table computeEWMACorrelations( Table returns, double decay_factor, int compute_mean) throws OException
```

Computes correlations using the Exponentially Weighted Mean Average (EWMA) method for time series entries included in specified time series returns table. This is equivalent to the View > Correlations > Matrix menu item on the Time Series Analysis Configuration screen. t compute mean (set mean to 0) <>0: compute mean MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- decay_factor - EWMA decay value
- compute_mean - indicates whether or not to compute mean

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMACorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMACorrelationsUsingMLE`

```java
public static Table computeEWMACorrelationsUsingMLE( Table returns) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMACorrelationsUsingMLE

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `computeEWMACorrelationsUsingMLE`

```java
public static Table computeEWMACorrelationsUsingMLE( Table returns, int vol_time_horizon) throws OException
```

Computes volatilities using the Exponentially Weighted Mean Average (EWMA) method with Maximum Likelihood Estimation (MLE) Optimization for time series entries included in specified time series returns table This is equivalent to the View > Correlations > Matrix menu item on the Time Series Analysis Configuration screen. volatility time horizon (default is 1 day) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry IDname (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- vol_time_horizon -

**Throws**
- OException

**AvsFunction:** TSERIES_ComputeEWMACorrelationsUsingMLE

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveHistoricalReturns`

```java
public static int saveHistoricalReturns( Table returns, int analysis_cfg_id) throws OException
```

Saves the specified returns as the historical returns dataset for the specified Time Series Analysis Configuration This is equivalent to the Time Series > Save Analysis Datasets menu item on the Market Manager main screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- analysis_cfg_id - ID of time series analysis configuration

**Throws**
- OException

**AvsFunction:** TSERIES_SaveHistoricalReturns

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } if (TimeSeries.saveHistoricalReturns(returns, 1) == 0){ OConsole.oprint("ERROR: Unable to Save Historical Returns for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveHistoricalReturns`

```java
public static int saveHistoricalReturns( Table returns, java.lang.String analysis_cfg_name) throws OException
```

Saves the specified returns as the historical returns dataset for the specified Time Series Analysis Configuration. This is equivalent to the Time Series > Save Analysis Datasets menu item on the Market Manager main screen. This function used to be TSERIES_SaveHistoricalReturnsByName MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- returns - Table of time series returns, with the following columns (generally the output of computeReturns ()): tsd_id (COL_TYPE_ENUM.COL_INT): Time Series Entry ID name (COL_TYPE_ENUM.COL_STRING): Time Series Entry Name save_date (COL_TYPE_ENUM.COL_INT): Julian date the data was saved on value_date (COL_TYPE_ENUM.COL_INT): Julian date for the date that the entry represents value (COL_TYPE_ENUM.COL_DOUBLE): data value prior_value (COL_TYPE_ENUM.COL_DOUBLE): data value for prior day returns (COL_TYPE_ENUM.COL_DOUBLE): returns value returns_mthd (COL_TYPE_ENUM.COL_INT): method used to compute returns (see tseries_returns_mthd table for values) obj_id (COL_TYPE_ENUM.COL_INT): index or volatility for the time series entry
- analysis_cfg_name - Name of time series analysis configuration

**Throws**
- OException

**AvsFunction:** TSERIES_SaveHistoricalReturnsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } if (TimeSeries.saveHistoricalReturns(returns, tsa_name) == 0){ OConsole.oprint("ERROR: Unable to Save Historical Returns for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveVolatilitiesAndCorrelations`

```java
public static int saveVolatilitiesAndCorrelations( Table volatilities, Table correlations, Table vol_dest) throws OException
```

No description documented.

**Parameters**
- volatilities -
- correlations -
- vol_dest -

**Throws**
- OException

**AvsFunction:** SCRIPT_TSERIES_SaveVolatilitiesAndCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveVolatilitiesAndCorrelations`

```java
public static int saveVolatilitiesAndCorrelations( Table volatilities, Table correlations, Table vol_dest, int save_universal) throws OException
```

No description documented.

**Parameters**
- volatilities -
- correlations -
- vol_dest -
- save_universal -

**Throws**
- OException

**AvsFunction:** SCRIPT_TSERIES_SaveVolatilitiesAndCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveVolatilitiesAndCorrelations`

```java
public static int saveVolatilitiesAndCorrelations( Table volatilities, Table correlations, Table vol_dest, int save_universal, int save_close) throws OException
```

No description documented.

**Parameters**
- volatilities -
- correlations -
- vol_dest -
- save_universal -
- save_close -

**Throws**
- OException

**AvsFunction:** SCRIPT_TSERIES_SaveVolatilitiesAndCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1, 0) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveVolatilitiesAndCorrelations`

```java
public static int saveVolatilitiesAndCorrelations( Table volatilities, Table correlations, Table vol_dest, int save_universal, int save_close, java.lang.String close_date) throws OException
```

No description documented.

**Parameters**
- volatilities -
- correlations -
- vol_dest -
- save_universal -
- save_close -
- close_date -

**Throws**
- OException

**AvsFunction:** SCRIPT_TSERIES_SaveVolatilitiesAndCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1, 0, "") == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

### `saveVolatilitiesAndCorrelations`

```java
public static int saveVolatilitiesAndCorrelations( Table volatilities, Table correlations, Table vol_dest, int save_universal, int save_close, java.lang.String close_date, Table closing_datasets) throws OException
```

No description documented.

**Parameters**
- volatilities -
- correlations -
- vol_dest -
- save_universal -
- save_close -
- close_date -
- closing_datasets -

**Throws**
- OException

**AvsFunction:** SCRIPT_TSERIES_SaveVolatilitiesAndCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1, 0, "", Util.NULL_TABLE) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(1); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table time_series_data; time_series_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(time_series_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data\n"); Util.exitFail(); } if (TimeSeries.saveData(time_series_data) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data\n"); time_series_data.destroy(); Util.exitFail(); } time_series_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table time_series_data, data_cfg; data_cfg = TimeSeries.loadDataConfig(); time_series_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(time_series_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data\n"); Util.exitFail(); } if (TimeSeries.saveData(time_series_data) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data\n"); time_series_data.destroy(); Util.exitFail(); } time_series_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, tsd, returns = Util.NULL_TABLE; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); tsd = TimeSeries.generateCurrentDataForAnalysisConfig(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Generate Current Data For " + tsa_name + "\n"); continue; } if (TimeSeries.saveData(tsd) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data for " + tsa_name + "\n"); tsd.destroy(); continue; } tsd.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, tsd, returns = Util.NULL_TABLE; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); tsd = TimeSeries.generateCurrentDataForAnalysisConfig(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Generate Current Data For " + tsa_name + "\n"); continue; } if (TimeSeries.saveData(tsd) == 0){ OConsole.oprint("ERROR: Problem Encountered Saving Time Series Data for " + tsa_name + "\n"); tsd.destroy(); continue; } tsd.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadData(1); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date, date); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date, date, 1); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date_str, date_str); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, prior_date_str, file_name; String err_str; int date, prior_date; Table tseries_data; date = OCalendar.today(); date_str = OCalendar.formatDateInt(date); prior_date = OCalendar.jumpMonths(date, -6); prior_date_str = OCalendar.formatDateInt(prior_date); tseries_data = TimeSeries.loadDataForDates(prior_date_str, date_str, 1); if (Table.isTableValid(tseries_data) == 0){ err_str = "ERROR: Unable To Load Time Series Data from " + prior_date_str + " to " + date_str + "\n"; OConsole.oprint(err_str); Util.exitFail(); } file_name = "TSERIES-DATA-" + prior_date_str + "-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadDataForLatestNObservations(1); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str, file_name; int date; Table tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); tseries_data = TimeSeries.loadDataForLatestNObservations(1, 1); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data\n"); Util.exitFail(); } file_name = "TSERIES-DATA-" + date_str + ".txt"; tseries_data.printTableDumpToFile(file_name); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_cfg, tseries_data; data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadUniversalForObjects(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Universal Time Series Data\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_cfg, tseries_data; data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadUniversalForObjects() == 0){ OConsole.oprint("ERROR: Unable to Load Universal Time Series Data\n"); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date, data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date, data_cfg, 0) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_str; int date; Table data_cfg, tseries_data; date = OCalendar.getLgbd(OCalendar.today()); date_str = OCalendar.formatDateInt(date); data_cfg = TimeSeries.loadDataConfig(); if (Table.isTableValid(data_cfg) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Data Configuration.\n"); Util.exitFail(); } if (TimeSeries.loadCloseForObjects(date_str, data_cfg, 0) == 0){ OConsole.oprint("ERROR: Unable to Load Closing Time Series Data for " + date_str + "\n"); data_cfg.destroy(); Util.exitFail(); } tseries_data = TimeSeries.generateCurrentData(); if (Table.isTableValid(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Generate Time Series Data.\n"); data_cfg.destroy(); Util.exitFail(); } if (TimeSeries.saveData(tseries_data) == 0){ OConsole.oprint("ERROR: Unable to Save Time Series Data.\n"); data_cfg.destroy(); tseries_data.destroy(); Util.exitFail(); } data_cfg.destroy(); tseries_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValuesStatistics(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValuesStatistics(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VALUES-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturns(tsa_name, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturnsStatistics(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns Stats for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisReturnsStatistics(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Returns Stats for " + tsa_name + "\n"); continue; } file_name = "TSERIES-RETURNS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilities(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatilities for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilities(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatilities for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilitiesStatistics(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatility Statistics for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisVolatilitiesStatistics(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to Compute Volatility Statistics for " + tsa_name + "\n"); continue; } file_name = "TSERIES-VOLS-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelations(tsa_id); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelations(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_name); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows; Table tsa_list, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisCorrelationDestinations(tsa_name, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: No Valid Correlation Destinations for " + tsa_name + "\n"); continue; } file_name = "TSERIES-CORR-DEST-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); if (TimeSeries.analysisSaveDatasets(tsa_id) == 0){ OConsole.oprint("ERROR: Failed to Save Dataset for " + tsa_name + "\n"); continue; } } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); if (TimeSeries.analysisSaveDatasets(tsa_name) == 0){ OConsole.oprint("ERROR: Failed to Save Dataset for " + tsa_name + "\n"); continue; } } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.exportDataConfigs("All TS Data Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Data Configuration\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, config_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); config_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(config_list, "tsd_id, tsd_name", "tseries_data_cfg", "tsd_id > 0"); if (TimeSeries.exportDataConfigs(t, config_list) == 0){ OConsole.oprint("ERROR exporting Time Series Data Configuration\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.exportAnalysisConfigs("All TS Analysis Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Analysis Configurations\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, tsa_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); tsa_list = TimeSeries.analysisListAllConfigurations(); if (TimeSeries.exportAnalysisConfigs(t, tsa_list) == 0){ OConsole.oprint("ERROR exporting Time Series Analysis Configurations\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.importDataConfigs ("All TS Data Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Data Configuration entries\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t) == 0){ OConsole.oprint("ERROR importing Time Series Data Configuration\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t, tsa_list) == 0){ OConsole.oprint("ERROR importing Time Series Data Configuration\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TimeSeries.importAnalysisConfigs ("All TS Analysis Cfg") == 0){ OConsole.oprint("ERROR exporting Time Series Analysis Configurations\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t) == 0){ OConsole.oprint("ERROR importing Time Series Analysis Configurations\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, tsa_list; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (TimeSeries.importDataConfigs(t, tsa_list) == 0){ OConsole.oprint("ERROR importing Time Series Analysis Configurations\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, returns, val_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); returns = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("Warning: Unable to compute values for " + tsa_name + "\n"); continue; } val_stats = TimeSeries.computeValueStatistics(returns); if (Table.isTableValid(val_stats) == 0){ OConsole.oprint("Warning: Unable to compute values stats for " + tsa_name + "\n"); returns.destroy(); continue; } file_name = "TSERIES-VALUES-STATS-" + tsa_name + ".txt"; returns.printTableDumpToFile(file_name); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeGARCHVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "GARCH-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeGARCHVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "GARCH-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, return_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } return_stats = TimeSeries.computeReturnsStatistics(returns); if (Table.isTableValid(return_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "RETURNS-STATS-" + tsa_name + ".txt"; return_stats.printTableDumpToFile(file_name); hist_values.destroy(); return_stats.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows, tsa_id; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_id); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns, 1); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95, 0); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name, file_name; int row, num_rows, tsa_id; Table tsa_list, hist_values; Table returns, vol_stats; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_id = tsa_list.getInt("tsd_id", row); tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_id, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_stats = TimeSeries.computeEWMAVolatilityStatistics(hist_values, returns); if (Table.isTableValid(vol_stats) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vol Stats for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } file_name = "EWMA-VOL-STATS-" + tsa_name + ".txt"; vol_stats.printTableDumpToFile(file_name); hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest, returns, ewma_vol = Util.NULL_TABLE, ewma_cor, garch_vol; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } garch_vol = TimeSeries.computeGARCHVolatilities(returns); if (Table.isTableValid(garch_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest, returns, ewma_vol = Util.NULL_TABLE, ewma_cor, garch_vol; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } garch_vol = TimeSeries.computeGARCHVolatilities(returns, 1); if (Table.isTableValid(garch_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute GARCH Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns, 1); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); garch_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilities(returns, 1, 0.95, 0); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelations(returns, 0.95); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, ewma_vol, ewma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } ewma_vol = TimeSeries.computeEWMAVolatilitiesUsingMLE(returns, 1); if (Table.isTableValid(ewma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } ewma_cor = TimeSeries.computeEWMACorrelationsUsingMLE(returns); if (Table.isTableValid(ewma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute EWMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(ewma_vol, ewma_cor, vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); ewma_vol.destroy(); ewma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } if (TimeSeries.saveHistoricalReturns(returns, 1) == 0){ OConsole.oprint("ERROR: Unable to Save Historical Returns for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, returns; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } if (TimeSeries.saveHistoricalReturns(returns, tsa_name) == 0){ OConsole.oprint("ERROR: Unable to Save Historical Returns for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); } hist_values.destroy(); returns.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1, 0) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1, 0, "") == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tsa_name; int row, num_rows; Table tsa_list, hist_values, vol_dest; Table returns, sma_vol, sma_cor; tsa_list = TimeSeries.analysisListAllConfigurations(); if (Table.isTableValid(tsa_list) == 0){ OConsole.oprint("ERROR: Unable to Load Time Series Configurations\n"); Util.exitFail(); } num_rows = tsa_list.getNumRows(); for (row = 1; row <= num_rows; row++){ tsa_name = tsa_list.getString("tsd_name", row); hist_values = TimeSeries.analysisValues(tsa_name, 1); if (Table.isTableValid(hist_values) == 0){ OConsole.oprint("ERROR: Unable to get Historical Values for " + tsa_name + "\n"); continue; } returns = TimeSeries.computeReturns(hist_values, 1); if (Table.isTableValid(returns) == 0){ OConsole.oprint("ERROR: Unable to Compute Returns for " + tsa_name + "\n"); hist_values.destroy(); continue; } vol_dest = TimeSeries.analysisVolatilityDestinations(tsa_name, 1); if (Table.isTableValid(vol_dest) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Destinations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); continue; } sma_vol = TimeSeries.computeSMAVolatilities(returns); if (Table.isTableValid(sma_vol) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Vols for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); continue; } sma_cor = TimeSeries.computeSMACorrelations(returns); if (Table.isTableValid(sma_cor) == 0){ OConsole.oprint("ERROR: Unable to Compute SMA Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); continue; } if (TimeSeries.saveVolatilitiesAndCorrelations(sma_vol, sma_cor, vol_dest, 1, 0, "", Util.NULL_TABLE) == 0){ OConsole.oprint("ERROR: Unable to Save Vols and Correlations for " + tsa_name + "\n"); hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); } hist_values.destroy(); returns.destroy(); vol_dest.destroy(); sma_vol.destroy(); sma_cor.destroy(); } tsa_list.destroy(); Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `TimeSeries.html`, `TimeSeries_1.html`
