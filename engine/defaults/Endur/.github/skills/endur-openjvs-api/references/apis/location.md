# Location

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Location extends java.lang.Object`

This class contains methods relating to Locations.

## Constructors

### `Location`

```java
public Location()
```

No description documented.

## Methods

### `getIsActive`

```java
public static int getIsActive(int location_id) throws OException
```

Determines whether a commodity's location is active. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_IsLocationActive

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, active_loc; location_id = 40001; active_loc = Location.getIsActive(location_id); OConsole.oprint ("\n" + active_loc); } }

### `getActiveStartDate`

```java
public static int getActiveStartDate(int location_id) throws OException
```

Retrieves a location's active start date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location's id

**Throws**
- OException

**AvsFunction:** COMM_GetActiveStartDateForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_start_date; location_id = 40001; loc_start_date = Location.getActiveStartDate(location_id); OConsole.oprint ("\n" + loc_start_date); } }

### `getActiveEndDate`

```java
public static int getActiveEndDate(int location_id) throws OException
```

Retrieves a location's active end date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location's id

**Throws**
- OException

**AvsFunction:** COMM_GetActiveEndDateForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_end_date; location_id = 40001; loc_end_date = Location.getActiveEndDate(location_id); OConsole.oprint ("\n" + loc_end_date); } }

### `getPipeline`

```java
public static int getPipeline(int location_id) throws OException
```

Retrieves a location's pipeline. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location's id

**Throws**
- OException

**AvsFunction:** COMM_GetPipelineForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_pipeline; location_id = 40001; loc_pipeline = Location.getActiveEndDate(location_id); OConsole.oprint ("\n" + loc_pipeline); } }

### `getDaysOffset`

```java
public static int getDaysOffset(int location_id) throws OException
```

Retrieves the days offset value for a location. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location's id

**Throws**
- OException

**AvsFunction:** COMM_GetDaysOffsetForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_days_offset; location_id = 40001; loc_days_offset = Location.getDaysOffset(location_id); OConsole.oprint ("\n" + loc_days_offset); } }

### `getIsOBA`

```java
public static int getIsOBA(int location_id) throws OException
```

Determines whether a location has been flagged as an OBA location. loc_type_oba_flag in gas_phys_loc_type table MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_ISLocationOBALocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, is_OBA_loc; location_id = 40001; is_OBA_loc = Location.getIsOBA(location_id); OConsole.oprint ("\n" + is_OBA_loc); } }

### `getMeasureGroup`

```java
public static int getMeasureGroup(int location_id) throws OException
```

Retrieves a location's measure group. measure_group_id in gas_phys_location table MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location's id

**Throws**
- OException

**AvsFunction:** COMM_GetMeasureGroupForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, measure_group; location_id = 40001; measure_group = Location.getMeasureGroup(location_id); OConsole.oprint ("\n" + measure_group); } }

### `getDensityAdjustment`

```java
public static double getDensityAdjustment(int location_id) throws OException
```

Retrieves a location's density adjustment. density_adjustment in gas_phys_location table MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetDensityAdjustment

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; double density_adjustment; location_id = 40002; density_adjustment = Location.getDensityAdjustment(location_id); OConsole.oprint ("\n" + density_adjustment); } }

### `getFirstDescription`

```java
public static java.lang.String getFirstDescription(int location_id) throws OException
```

Retrieves a location's first description desc1 in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetFirstDescriptionForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc1; location_id = 40002; desc1 = Location.getFirstDescription(location_id); OConsole.oprint ("\n" + desc1); } }

### `getSecondDescription`

```java
public static java.lang.String getSecondDescription(int location_id) throws OException
```

Retrieves a location's second description desc2 in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetSecondDescriptionForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getSecondDescription(location_id); OConsole.oprint ("\n" + desc); } }

### `getThirdDescription`

```java
public static java.lang.String getThirdDescription(int location_id) throws OException
```

Retrieves a location's third description desc3 in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetThirdDescriptionForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getThirdDescription(location_id); OConsole.oprint ("\n" + desc); } }

### `getFourthDescription`

```java
public static java.lang.String getFourthDescription(int location_id) throws OException
```

Retrieves a location's fourth description desc4 in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetFourthDescriptionForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getFourthDescription(location_id); OConsole.oprint ("\n" + desc); } }

### `getFifthDescription`

```java
public static java.lang.String getFifthDescription(int location_id) throws OException
```

Retrieves a location's fifth description desc5 in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetFifthDescriptionForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getFifthDescription(location_id); OConsole.oprint ("\n" + desc); } }

### `getGroupDescription`

```java
public static java.lang.String getGroupDescription(int location_id) throws OException
```

Retrieves a location's group description. loc_group_desc in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetGroupDescriptionForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String group_desc; location_id = 40002; group_desc = Location.getGroupDescription(location_id); OConsole.oprint ("\n" + group_desc); } }

### `getIsConstrained`

```java
public static int getIsConstrained(int location_id) throws OException
```

Determines if a location is constrained. constrained in gas_phys_location table MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_ISLocationConstrained

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, constrained_yn; location_id = 40002; constrained_yn = Location.getIsConstrained(location_id); OConsole.oprint ("\n" + constrained_yn); } }

### `getLocationDirection`

```java
public static int getLocationDirection(int location_id) throws OException
```

Determines the location's direction. loc_dir_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetLocationDirection

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_dir; location_id = 40002; loc_dir = Location.getLocationDirection(location_id); OConsole.oprint ("\n" + loc_dir); } }

### `getState`

```java
public static int getState(int location_id) throws OException
```

Retrieves a location's state ID state_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetStateIDForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, state_id; location_id = 40002; state_id = Location.getState(location_id); OConsole.oprint ("\n" + state_id); } }

### `getLocationType`

```java
public static int getLocationType(int location_id) throws OException
```

Retrieves a location's type. location_type in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetLocationType

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_type; location_id = 40002; loc_type = Location.getLocationType(location_id); OConsole.oprint ("\n" + loc_type); } }

### `getLocationTypeName`

```java
public static java.lang.String getLocationTypeName(int location_id) throws OException
```

Retrieves a location's type name NONE MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetLocationTypeName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String loc_type; location_id = 40002; loc_type = Location.getLocationTypeName(location_id); OConsole.oprint ("\n" + loc_type); } }

### `getGeographicLocation`

```java
public static int getGeographicLocation(int location_id) throws OException
```

Retrieves the geographic location. geo_loc_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id -

**Throws**
- OException

**AvsFunction:** COMM_GetGeographicLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, geo_loc; location_id = 40001; geo_loc = Location.getGeographicLocation(location_id); OConsole.oprint ("\n" + geo_loc); } }

### `getMilepost`

```java
public static double getMilepost(int location_id) throws OException
```

Retrieves a locations milepost. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetMilePostForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; double milepost; location_id = 40001; milepost = Location.getMilepost(location_id); OConsole.oprint ("\n" + milepost); } }

### `getProjectionMethod`

```java
public static int getProjectionMethod(int location_id) throws OException
```

Retrieves a location's projection method. Value is referenced via the proj_method value in the gas_phys_value_pool table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetProjectionMethodForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, proj_method; location_id = 40001; proj_method = Location.getProjectionMethod(location_id); OConsole.oprint ("\n" + proj_method); } }

### `getInterconnect`

```java
public static int getInterconnect(int location_id) throws OException
```

Retrieves a location's Interconnect. interconnect_loc_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetInterConnectForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, interconnect; location_id = 40001; interconnect = Location.getInterconnect(location_id); OConsole.oprint ("\n" + interconnect); } }

### `getIndexSubGroup`

```java
public static int getIndexSubGroup(int location_id) throws OException
```

Retrieves a location index subgroup. idx_subgroup in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetIndexSubGroupForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, idx_subgroup; location_id = 40108; idx_subgroup = Location.getIndexSubGroup(location_id); OConsole.oprint ("\n" + idx_subgroup); } }

### `getMeter`

```java
public static java.lang.String getMeter(int location_id) throws OException
```

Retrieves a location's meter. meter_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetMeterForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String meter; location_id = 40002; meter = Location.getMeter(location_id); OConsole.oprint("\n" + meter); } }

### `getDRN`

```java
public static java.lang.String getDRN(int location_id) throws OException
```

Retrieves a location's DRN drn_number in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id

**Throws**
- OException

**AvsFunction:** COMM_GetDRNForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String DRN; location_id = 40002; DRN = Location.getDRN(location_id); OConsole.oprint("\n" + DRN); } }

### `getValuePool`

```java
public static int getValuePool(int location_id) throws OException
```

Retrieve a location's value pool. vpool_id in gas_phys_location (vpool_name can be referenced via gas_phys_value_pool). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id.

**Throws**
- OException

**AvsFunction:** COMM_GetValuePoolForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, vpool; location_id = 40002; vpool = Location.getValuePool(location_id); OConsole.oprint("\n" + vpool); } }

### `getTimeZone`

```java
public static int getTimeZone(int location_id) throws OException
```

Retrieves a location's time zone. time_zone_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id.

**Throws**
- OException

**AvsFunction:** COMM_GetTimeZoneForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, tzone; location_id = 40002; tzone = Location.getTimeZone(location_id); OConsole.oprint("\n" + tzone); } }

### `getZone`

```java
public static int getZone(int location_id) throws OException
```

Retrieves a location's zone. zone_id in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id.

**Throws**
- OException

**AvsFunction:** COMM_GetZoneForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, zone; location_id = 40002; zone = Location.getZone(location_id); OConsole.oprint("\n" + zone); } }

### `getLongName`

```java
public static java.lang.String getLongName(int location_id) throws OException
```

Retrieves a location's long name. loc_long_name in gas_phys_location MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - the location id.

**Throws**
- OException

**AvsFunction:** COMM_GetLocationLongName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String loc_long_name; location_id = 40002; loc_long_name = Location.getLongName(location_id); OConsole.oprint("\n" + loc_long_name); } }

### `setLocInfo`

```java
public static int setLocInfo(int location_id, int loc_info_type, java.lang.String loc_info) throws OException
```

Sets the value of a loc info field. Function available in 70R6 and 80R2 GUI: Admin Mgr > Energy Administrations > Commodity Delivery > Locations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - location of interest
- loc_info_type - loc_info type_id of interest
- loc_info - string value to set

**Throws**
- OException

**AvsFunction:** COMM_SetLocInfo_loc_info_type_id

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int loc_info_type = 20009; int location_id = 40695; String loc_info_type_name ="jr3"; String result; Table table; result = Location.getLocInfo(location_id, loc_info_type_name); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, loc_info_type, "fooyes"); result = Location.getLocInfo(location_id, loc_info_type); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, "jr3", "no"); result = Location.getLocInfo(location_id, "jr3"); table = Table.tableNew(result); table.viewTable(); } }

### `setLocInfo`

```java
public static int setLocInfo(int location_id, java.lang.String loc_info_type, java.lang.String loc_info) throws OException
```

Sets the value of a loc info field. Function available in 70R6 and 80R2 GUI: Admin Mgr > Energy Administrations > Commodity Delivery > Locations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - int , location of interest string int loc_info_type_name - loc_info name of interest
- loc_info_type -
- loc_info - string value to set

**Throws**
- OException

**AvsFunction:** COMM_SetLocInfo_loc_info_type_name

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int loc_info_type = 20009; int location_id = 40695; String loc_info_type_name ="jr3"; String result; Table table; result = Location.getLocInfo(location_id, loc_info_type_name); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, loc_info_type, "fooyes"); result = Location.getLocInfo(location_id, loc_info_type); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, "jr3", "no"); result = Location.getLocInfo(location_id, "jr3"); table = Table.tableNew(result); table.viewTable(); } }

### `getLocInfo`

```java
public static java.lang.String getLocInfo(int location_id, int loc_info_type) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id -
- loc_info_type -

**Throws**
- OException

**AvsFunction:** COMM_GetLocInfo_loc_info_type_id

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40695; int loc_info_type = 20009; String loc_info_type_name ="jr3"; String result; Table table; result = Location.getLocInfo(location_id, loc_info_type_name); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, loc_info_type, "fooyes"); result = Location.getLocInfo(location_id, loc_info_type); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, "jr3", "no"); result = Location.getLocInfo(location_id, "jr3"); table = Table.tableNew(result); table.viewTable(); } }

### `getLocInfo`

```java
public static java.lang.String getLocInfo(int location_id, java.lang.String loc_info_type) throws OException
```

Returns the value of a loc info field as a string. Fails if the loc_info field name is ambiguous. Function applies to versions 70R6 and 80R2 GUI: Admin Mgr > Energy Administrations > Commodity Delivery > Locations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - location of interest
- loc_info_type -

**Throws**
- OException

**AvsFunction:** COMM_GetLocInfo_loc_info_type_name

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String loc_info_type_name, result; //Location ID from Commodity Delivery Screen location_id = 40015; //Custom Location Info Field loc_info_type_name = "Example Info Field"; //Data stored in info field result = Location.getLocInfo(location_id, loc_info_type_name); OConsole.oprint("\nLocation Info Field: " + loc_info_type_name + " contains " + result); } }

### `getLocationIdFromName`

```java
public static int getLocationIdFromName(int pipeline_id, int idx_subgroup, java.lang.String name) throws OException
```

Returns the location ID when pipeline ID, index subgroup ID and location name are provided MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- pipeline_id - The database ID of the pipeline
- idx_subgroup - The database ID of the index subgroup
- name - The name of the location to find

**Returns:** on success, the location ID from the database on fail, -1.

**Throws**
- OException - throws the standard OException

**AvsFunction:** COMM_GetLocationIdFromName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, idx_subgroup, location_id; String name; pipeline_id = 40002; idx_subgroup = 10000; name = "pipe312"; location_id = Location.getLocationIdFromName(pipeline_id, idx_subgroup, name); OConsole.oprint ("\n" + location_id); } }

### `getLocationLabel`

```java
public static java.lang.String getLocationLabel( Transaction tran, int side, int is_phys_side) throws OException
```

Returns a descriptive string that is used in many screens in the system. The string details the side, commodity type, and multiple levels of location detail. The string is built by calling multiple functions to discover the details of the pipelines, index groups, zones etc. A sample output of this function is: '1: Crude Oil, WTI, Western US, US Gulf Coast, Brooklyn'

**Parameters**
- tran - tran
- side - side
- is_phys_side - is_physical_side flag

**Returns:** Method allways returns a string that will belong to the caller

**Throws**
- OException

**AvsFunction:** COMM_GetLocationLabel

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_type; Transaction tran; tran = Transaction.retrieve( 23434 ) ; location_id = 40002; String res = Location.getLocationLabel( tran, 1, 1 ) ; OConsole.oprint ("\n" + res ); } }

### `getIndexGroup`

```java
public static int getIndexGroup(int location_id) throws OException
```

Retrieves a Location Index Group. ASSOCIATED_GUI_PROCESS: The Location, Index Subgroup, Pipeline, and Idx Group are all configured in the Admin Mgr Commodity Delivery screen. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- location_id - the location id

**Returns:** The Index Group value is determined by looking at one of two places. First, if the Location Index Subgroup is non-zero, then the Index Group that the Index Subgroup is associated with is returned. If the Index Subgroup is zero, then the Location Pipeline Index Group is returned.

**Throws**
- OException

**AvsFunction:** COMM_GetIndexGroupForLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, idx_group; location_id = 40108; idx_group = Location.getIndexGroup(location_id); OConsole.oprint ("The Index Group is " + idx_group); } }

### `getLocationTableForIdxSubGroup`

```java
public static Table getLocationTableForIdxSubGroup(int IdxSubGroup, int include_zero_loc_idx_subgroups) throws OException
```

The function returns a table with all the rows from the location static table which has matching index sub group. The client script is expected to destroy the returned table. MINIMUM_SYSTEM_VERSION: V100R2

**Parameters**
- IdxSubGroup - idx sub group ID.
- include_zero_loc_idx_subgroups - When TRUE, return table includes rows from location table with IdxSubGroup=0 AND location.pipeline.ins_type = 'idxgroup' of 'IdxSubGroup'

**Returns:** On Success: Function return the location table for the given index sub group. On Failure: Function throws OException.

**Throws**
- OException

**AvsFunction:** COMM_GetLocationTableForIdxSubGroup

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran =OpService.retrieveOriginalTran(1); int idxSubGroupId=tran.getFieldInt(TRANF_FIELD.TRANF_IDX_SUBGROUP.toInt(), 1); Table locationsForSubGroupId=Location.GetLocationTableForIdxSubGroup(idxSubGroupId,0); locationsForSubGroupId.viewTable(); locationsForSubGroupId.destroy(); } }

### `updateDateSequenceForCyclePipeline`

```java
public static OLF_RETURN_CODE updateDateSequenceForCyclePipeline(int location_id, Table table) throws OException
```

Exposes internal functionality to the OpenJVS Location class to allow for the editing of the Date on a Date Sequence Definition, based upon the given Location ID. This functionality is only applicable to Locations that are attached to Cycle Pipelines, and which have the given Cycle Label already present on their default Date Sequence. PREREQUISITES: Input table must have two columns: One column a Julian Date in Integer format, the other column a String containing the Cycle label ASSOCIATED_GUI_PROCESS: This method performs the same operation as manually updating the Date column on the Defined Dates Maintenance screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: N/A SPECIFIC_CONTEXT: Function is only applicable for Cycle Pipeline Locations

**Parameters**
- location_id - Location ID of cycle pipeline location being updated
- table - Table must have only two columns: One column a Julian Date in Integer format, the other column a String containing the Cycle label

**Returns:** Success: OLF_RETURN_SUCCEED, Failure: OLF_RETURN_INVALID_ARG or OLF_RETURN_APP_FAILURE

**Throws**
- OException - Incorrect input variables will cause an exception describing the incorrect input to be thrown.

**AvsFunction:** COMM_UpdateDateSequenceForCyclePipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = Table.tableNew(); int location_id = 41427; // Add correct columns to table: table.addCol("cycle_label", COL_TYPE_ENUM.COL_STRING); table.addCol("cycle_date", COL_TYPE_ENUM.COL_INT); table.addRow(); // Set Date Sequence values to be updated table.setString("cycle_label", 1, "DO-NOT-USE-1"); table.setInt("cycle_date", 1, 40536); // Update Date Sequence: Location.updateDateSequenceForCyclePipeline(location_id, table); } }

### `updateDateSequenceForCyclePipeline`

```java
public static OLF_RETURN_CODE updateDateSequenceForCyclePipeline(java.lang.String pipeline_name, java.lang.String product_name, java.lang.String location_name, Table table) throws OException
```

Exposes internal functionality to the OpenJVS Location class to allow for the editing of the Date on a Date Sequence Definition, based upon the given Pipeline name, Product name, and Location name. This functionality is only applicable to Locations that are attached to Cycle Pipelines, and which have the given Cycle Label already present on their default Date Sequence. PREREQUISITES: Input table must have two columns: One column a Julian Date in Integer format, the other column a String containing the Cycle label ASSOCIATED_GUI_PROCESS: This method performs the same operation as manually updating the Date column on the Defined Dates Maintenance screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: N/A SPECIFIC_CONTEXT: Function is only applicable for Cycle Pipeline Locations

**Parameters**
- pipeline_name - Name of Cycle Pipeline where given Location resides
- product_name - Product of given Location
- location_name - Location which will have its Date Sequence updated
- table - Table must have only two columns: One column a Julian Date in Integer format, the other column a String containing the Cycle label

**Returns:** OLF_RETURN_CODE: Success=OLF_RETURN_SUCCEED, Failure= OLF_RETURN_INVALID_ARG or OLF_RETURN_APP_FAILURE

**Throws**
- OException - Incorrect input variables will cause an exception describing the incorrect input to be thrown.

**AvsFunction:** COMM_UpdateDateSequenceForCyclePipelineName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pipeline_name = "COLONIAL PL"; String product_name = "HO"; String location_name = "USGC"; Table table = Table.tableNew(); int location_id = 41427; // Add correct columns to table: table.addCol("cycle_label", COL_TYPE_ENUM.COL_STRING); table.addCol("cycle_date", COL_TYPE_ENUM.COL_INT); table.addRow(); // Set Date Sequence values to be updated table.setString("cycle_label", 1, "DO-NOT-USE-1"); table.setInt("cycle_date", 1, 40536); // Update Date Sequence: Location.updateDateSequenceForCyclePipeline(pipeline_name, product_name, location_name, table); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, active_loc; location_id = 40001; active_loc = Location.getIsActive(location_id); OConsole.oprint ("\n" + active_loc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_start_date; location_id = 40001; loc_start_date = Location.getActiveStartDate(location_id); OConsole.oprint ("\n" + loc_start_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_end_date; location_id = 40001; loc_end_date = Location.getActiveEndDate(location_id); OConsole.oprint ("\n" + loc_end_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_pipeline; location_id = 40001; loc_pipeline = Location.getActiveEndDate(location_id); OConsole.oprint ("\n" + loc_pipeline); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_days_offset; location_id = 40001; loc_days_offset = Location.getDaysOffset(location_id); OConsole.oprint ("\n" + loc_days_offset); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, is_OBA_loc; location_id = 40001; is_OBA_loc = Location.getIsOBA(location_id); OConsole.oprint ("\n" + is_OBA_loc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, measure_group; location_id = 40001; measure_group = Location.getMeasureGroup(location_id); OConsole.oprint ("\n" + measure_group); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; double density_adjustment; location_id = 40002; density_adjustment = Location.getDensityAdjustment(location_id); OConsole.oprint ("\n" + density_adjustment); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc1; location_id = 40002; desc1 = Location.getFirstDescription(location_id); OConsole.oprint ("\n" + desc1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getSecondDescription(location_id); OConsole.oprint ("\n" + desc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getThirdDescription(location_id); OConsole.oprint ("\n" + desc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getFourthDescription(location_id); OConsole.oprint ("\n" + desc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String desc; location_id = 40002; desc = Location.getFifthDescription(location_id); OConsole.oprint ("\n" + desc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String group_desc; location_id = 40002; group_desc = Location.getGroupDescription(location_id); OConsole.oprint ("\n" + group_desc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, constrained_yn; location_id = 40002; constrained_yn = Location.getIsConstrained(location_id); OConsole.oprint ("\n" + constrained_yn); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_dir; location_id = 40002; loc_dir = Location.getLocationDirection(location_id); OConsole.oprint ("\n" + loc_dir); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, state_id; location_id = 40002; state_id = Location.getState(location_id); OConsole.oprint ("\n" + state_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_type; location_id = 40002; loc_type = Location.getLocationType(location_id); OConsole.oprint ("\n" + loc_type); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String loc_type; location_id = 40002; loc_type = Location.getLocationTypeName(location_id); OConsole.oprint ("\n" + loc_type); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, geo_loc; location_id = 40001; geo_loc = Location.getGeographicLocation(location_id); OConsole.oprint ("\n" + geo_loc); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; double milepost; location_id = 40001; milepost = Location.getMilepost(location_id); OConsole.oprint ("\n" + milepost); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, proj_method; location_id = 40001; proj_method = Location.getProjectionMethod(location_id); OConsole.oprint ("\n" + proj_method); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, interconnect; location_id = 40001; interconnect = Location.getInterconnect(location_id); OConsole.oprint ("\n" + interconnect); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, idx_subgroup; location_id = 40108; idx_subgroup = Location.getIndexSubGroup(location_id); OConsole.oprint ("\n" + idx_subgroup); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String meter; location_id = 40002; meter = Location.getMeter(location_id); OConsole.oprint("\n" + meter); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String DRN; location_id = 40002; DRN = Location.getDRN(location_id); OConsole.oprint("\n" + DRN); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, vpool; location_id = 40002; vpool = Location.getValuePool(location_id); OConsole.oprint("\n" + vpool); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, tzone; location_id = 40002; tzone = Location.getTimeZone(location_id); OConsole.oprint("\n" + tzone); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, zone; location_id = 40002; zone = Location.getZone(location_id); OConsole.oprint("\n" + zone); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String loc_long_name; location_id = 40002; loc_long_name = Location.getLongName(location_id); OConsole.oprint("\n" + loc_long_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int loc_info_type = 20009; int location_id = 40695; String loc_info_type_name ="jr3"; String result; Table table; result = Location.getLocInfo(location_id, loc_info_type_name); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, loc_info_type, "fooyes"); result = Location.getLocInfo(location_id, loc_info_type); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, "jr3", "no"); result = Location.getLocInfo(location_id, "jr3"); table = Table.tableNew(result); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40695; int loc_info_type = 20009; String loc_info_type_name ="jr3"; String result; Table table; result = Location.getLocInfo(location_id, loc_info_type_name); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, loc_info_type, "fooyes"); result = Location.getLocInfo(location_id, loc_info_type); table = Table.tableNew(result); table.viewTable(); Location.setLocInfo(location_id, "jr3", "no"); result = Location.getLocInfo(location_id, "jr3"); table = Table.tableNew(result); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id; String loc_info_type_name, result; //Location ID from Commodity Delivery Screen location_id = 40015; //Custom Location Info Field loc_info_type_name = "Example Info Field"; //Data stored in info field result = Location.getLocInfo(location_id, loc_info_type_name); OConsole.oprint("\nLocation Info Field: " + loc_info_type_name + " contains " + result); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, idx_subgroup, location_id; String name; pipeline_id = 40002; idx_subgroup = 10000; name = "pipe312"; location_id = Location.getLocationIdFromName(pipeline_id, idx_subgroup, name); OConsole.oprint ("\n" + location_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, loc_type; Transaction tran; tran = Transaction.retrieve( 23434 ) ; location_id = 40002; String res = Location.getLocationLabel( tran, 1, 1 ) ; OConsole.oprint ("\n" + res ); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, idx_group; location_id = 40108; idx_group = Location.getIndexGroup(location_id); OConsole.oprint ("The Index Group is " + idx_group); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran =OpService.retrieveOriginalTran(1); int idxSubGroupId=tran.getFieldInt(TRANF_FIELD.TRANF_IDX_SUBGROUP.toInt(), 1); Table locationsForSubGroupId=Location.GetLocationTableForIdxSubGroup(idxSubGroupId,0); locationsForSubGroupId.viewTable(); locationsForSubGroupId.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = Table.tableNew(); int location_id = 41427; // Add correct columns to table: table.addCol("cycle_label", COL_TYPE_ENUM.COL_STRING); table.addCol("cycle_date", COL_TYPE_ENUM.COL_INT); table.addRow(); // Set Date Sequence values to be updated table.setString("cycle_label", 1, "DO-NOT-USE-1"); table.setInt("cycle_date", 1, 40536); // Update Date Sequence: Location.updateDateSequenceForCyclePipeline(location_id, table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pipeline_name = "COLONIAL PL"; String product_name = "HO"; String location_name = "USGC"; Table table = Table.tableNew(); int location_id = 41427; // Add correct columns to table: table.addCol("cycle_label", COL_TYPE_ENUM.COL_STRING); table.addCol("cycle_date", COL_TYPE_ENUM.COL_INT); table.addRow(); // Set Date Sequence values to be updated table.setString("cycle_label", 1, "DO-NOT-USE-1"); table.setInt("cycle_date", 1, 40536); // Update Date Sequence: Location.updateDateSequenceForCyclePipeline(pipeline_name, product_name, location_name, table); } }
```

## Provenance

Embedded pages: `Location.html`, `Location_1.html`
