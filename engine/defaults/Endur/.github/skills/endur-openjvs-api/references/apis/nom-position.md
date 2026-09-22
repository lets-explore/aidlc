# NomPosition

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class NomPosition extends java.lang.Object`

This class contains methods for getting position information for Nominations.

## Constructors

### `NomPosition`

```java
public NomPosition()
```

No description documented.

## Methods

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00"); } }

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time, int start_jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -
- start_jd -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd); } }

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time, int start_jd, int end_jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -
- start_jd -
- end_jd -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd); } }

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time, int start_jd, int end_jd, int daily_jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -
- start_jd -
- end_jd -
- daily_jd -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd); } }

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time, int start_jd, int end_jd, int daily_jd, int to_units) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -
- start_jd -
- end_jd -
- daily_jd -
- to_units -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd, 0); } }

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time, int start_jd, int end_jd, int daily_jd, int to_units, java.lang.String unit_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -
- start_jd -
- end_jd -
- daily_jd -
- to_units -
- unit_colname -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd, 0, "unit"); } }

### `positionExpandHourlyVolume`

```java
public static int positionExpandHourlyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, java.lang.String hourly_date_colname, java.lang.String start_hour_colname, java.lang.String end_hour_colname, java.lang.String hourly_volume_colname, int time_zone, java.lang.String day_start_time, int start_jd, int end_jd, int daily_jd, int to_units, java.lang.String unit_colname, java.lang.String location_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t -
- start_dt_colname -
- end_dt_colname -
- hourly_vol_colname -
- pos_date_colname -
- pos_volume_colname -
- hourly_date_colname -
- start_hour_colname -
- end_hour_colname -
- hourly_volume_colname -
- time_zone -
- day_start_time -
- start_jd -
- end_jd -
- daily_jd -
- to_units -
- unit_colname -
- location_colname -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandHourlyVolume_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd, 0, "unit", "location_id"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname, java.lang.String time_zone_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal
- time_zone_colname - the name of the column that contains the time zone of the deal

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname, java.lang.String time_zone_colname, java.lang.String day_start_time_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal
- time_zone_colname - the name of the column that contains the time zone of the deal
- day_start_time_colname - the name of the column that contains the day start time of the deal

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname, java.lang.String time_zone_colname, java.lang.String day_start_time_colname, java.lang.String specific_gravity_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal
- time_zone_colname - the name of the column that contains the time zone of the deal
- day_start_time_colname - the name of the column that contains the day start time of the deal
- specific_gravity_colname -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname, java.lang.String time_zone_colname, java.lang.String day_start_time_colname, java.lang.String specific_gravity_colname, java.lang.String air_vacuum_factor_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal
- time_zone_colname - the name of the column that contains the time zone of the deal
- day_start_time_colname - the name of the column that contains the day start time of the deal
- specific_gravity_colname -
- air_vacuum_factor_colname -

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity", "air_vacuum_factor"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname, java.lang.String time_zone_colname, java.lang.String day_start_time_colname, java.lang.String specific_gravity_colname, java.lang.String air_vacuum_factor_colname, java.lang.String gmt_start_dt_colname) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal
- time_zone_colname - the name of the column that contains the time zone of the deal
- day_start_time_colname - the name of the column that contains the day start time of the deal
- specific_gravity_colname -
- air_vacuum_factor_colname -
- gmt_start_dt_colname - the name of the column that contains the gmt start dates of the csd

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity", "air_vacuum_factor", "gmt_start_date_time"); } }

### `expandDailyVolume`

```java
public static int expandDailyVolume( Table src_t, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String hourly_vol_colname, int start_jd, int end_jd, int daily_jd, int blowout, java.lang.String pos_date_colname, java.lang.String pos_volume_colname, int to_units, java.lang.String unit_colname, java.lang.String location_colname, java.lang.String time_zone_colname, java.lang.String day_start_time_colname, java.lang.String specific_gravity_colname, java.lang.String air_vacuum_factor_colname, java.lang.String gmt_start_dt_colname, java.lang.String gmt_end_dt_colname) throws OException
```

This function calculates daily volumes based on the hourly volume stored in the comm_schedule_detail records. It will add to the src_t two columns, one for dates and one for volumes. If the 'expand_rows' value is false, then the dates and volumes will be stored in arrays. If expand_rows' is true, then additional rows are added for the additional dates. This functions (OpenJVS only) appears in V70R4 and up. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- src_t - the table to be worked on
- start_dt_colname - the name of the column that contains the day start dates of the csd
- end_dt_colname - the name of the column that contains the day end date of the csd
- hourly_vol_colname - the name of the column that contains the hourly volumes of the csd
- start_jd - the first date of interest, use 0 to accept all dates before end date
- end_jd - the last date of interest, use 0 to to accept all dates after start date
- daily_jd - the last date to view individual dates, after this date, show som only.
- blowout - Flag to determine if output should be in arrays or not. False is preferred as it will require less memory. False if the data is to be retrieved from a script. True is used when a script calls back into core code to process the data.
- pos_date_colname - Name of column added by the function to hold the volume_date
- pos_volume_colname - Name of column added by the function to hold volume_quantity
- to_units - Unit to display volume unit in
- unit_colname - The name of the column that contains the volume unit of the deal
- location_colname - the name of the column that contains the location id of the deal
- time_zone_colname - the name of the column that contains the time zone of the deal
- day_start_time_colname - the name of the column that contains the day start time of the deal
- specific_gravity_colname -
- air_vacuum_factor_colname -
- gmt_start_dt_colname - the name of the column that contains the gmt start dates of the csd
- gmt_end_dt_colname - the name of the column that contains the gmt start dates of the csd

**Throws**
- OException

**AvsFunction:** NOM_PositionExpandDailyVolume

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity", "air_vacuum_factor", "gmt_start_date_time", "gmt_end_date_time"); } }

### `truncateArrays`

```java
public static int truncateArrays( Table src_t, int start_jd, int end_jd, int daily_jd, java.lang.String start_dt_colname, java.lang.String end_dt_colname, java.lang.String pos_date_colname, java.lang.String pos_volume_colname) throws OException
```

This function removes extra rows in the pos_date COL_TYPE_ENUM.COL_DATE_TIME_ARRAY and pos_volume COL_TYPE_ENUM.COL_DOUBLE_ARRAY array columns created in NOM_PositionExpandHourlyVolume() in an RTPE script. This is necessary in an RTPE script running in global mode when the definitions do not match the min or max start/end date filters. Comments: This was written originally to support an RTP script, but could be useable elsewhere MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src_t - the source table.
- start_jd - the date from the start date filter.
- end_jd - the date from the end date filter.
- daily_jd - the last date to view individual dates.
- start_dt_colname - the column that contains the start dates of the csd
- end_dt_colname - the column that contains the enddates of the csd
- pos_date_colname - specifies the name of the column added to contain the position date for daily positions
- pos_volume_colname - specifies the name of the column added to contain the position volume for daily positions

**Throws**
- OException

**AvsFunction:** NOM_PositionPageTruncateArrays

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; Table comm = argt ; Table tblMasterDetails = Positions.rtptableGetTableN (comm, "comm.MasterDetails"); int start_jd = 38441; // Apr 1, 2005 int end_jd = 38470; // Apr 30, 2005 int intDailyView = 0; int gmt_time_zone = 1000; NomPosition.expandDailyVolume(tblMasterDetails , "gmt_start_date_time", "gmt_end_date_time", "quantity", start_jd, end_jd, intDailyView, 0, "volume_date", "volume_quantity", 0, "unit", "location_id"); NomPosition.truncateArrays(tblMasterDetails, start_jd, end_jd, intDailyView, "gmt_start_date_time", "gmt_end_date_time", "volume_date", "volume_quantity"); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd, 0); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd, 0, "unit"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, tblMasterDetails; int start_jd, end_jd = 38470, daily_view_jd, gmt_time_zone; argt = context.getArgumentsTable(); tblMasterDetails = Positions.rtptableGetTableN(argt, "comm.MasterDetails"); start_jd = 38441; // Apr 1, 2005 end_jd = 38470; // Apr 30, 2005 daily_view_jd = 0; gmt_time_zone = 1000; NomPosition.positionExpandHourlyVolume(tblMasterDetails, "gmt_start_date_time", "gmt_end_date_time", "quantity", "volume_date", "volume_quantity", "hourly_local_date", "hourly_start_time", "hourly_end_time", "hourly_vol", gmt_time_zone, "0:00", start_jd, end_jd, daily_view_jd, 0, "unit", "location_id"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int intUnitID; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity", "air_vacuum_factor"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity", "air_vacuum_factor", "gmt_start_date_time"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table comm = Util.NULL_TABLE; Table tblMasterDetails; Table tblRTPE_Config = Util.NULL_TABLE; String strPageName = ""; int static_start_date = 0; int start_jd; int static_end_date = 0; int end_jd; int daily_view_jd; int intUnitID; String strDailyViewValue = ""; tblMasterDetails = Positions.rtptableGetTableN (comm , "comm.MasterDetails"); start_jd = Positions.posComputeStartDateFromSymbolic (tblRTPE_Config, strPageName , static_start_date); end_jd = Positions.posComputeEndDateFromSymbolic (tblRTPE_Config, strPageName , start_jd , static_end_date); daily_view_jd = OCalendar.parseString (strDailyViewValue, -1, start_jd); intUnitID = tblRTPE_Config.getInt("id", 1); NomPosition.expandDailyVolume(tblMasterDetails, "day_start_date_time", "day_end_date_time", "quantity", start_jd, end_jd, daily_view_jd, 0, "volume_date", "volume_quantity", intUnitID, "unit", "location_id", "time_zone", "day_start_time", "specific_gravity", "air_vacuum_factor", "gmt_start_date_time", "gmt_end_date_time"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; Table comm = argt ; Table tblMasterDetails = Positions.rtptableGetTableN (comm, "comm.MasterDetails"); int start_jd = 38441; // Apr 1, 2005 int end_jd = 38470; // Apr 30, 2005 int intDailyView = 0; int gmt_time_zone = 1000; NomPosition.expandDailyVolume(tblMasterDetails , "gmt_start_date_time", "gmt_end_date_time", "quantity", start_jd, end_jd, intDailyView, 0, "volume_date", "volume_quantity", 0, "unit", "location_id"); NomPosition.truncateArrays(tblMasterDetails, start_jd, end_jd, intDailyView, "gmt_start_date_time", "gmt_end_date_time", "volume_date", "volume_quantity"); } }
```

## Provenance

Embedded pages: `NomPosition.html`, `NomPosition_1.html`
