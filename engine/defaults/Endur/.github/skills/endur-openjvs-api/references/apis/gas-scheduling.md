# GasScheduling

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class GasScheduling extends java.lang.Object`

This class contains methods to dealing with gas scheduling.

## Constructors

### `GasScheduling`

```java
public GasScheduling()
```

No description documented.

## Methods

### `allocateMeasurementVolumes`

```java
public static int allocateMeasurementVolumes(int location_id, int start_date, int end_date, Table status_table) throws OException
```

This function performs the auto-allocation of measured quantities provided by the volume-management system in gas scheduling. It will scan the measurement_data for meters that require allocation, and allocate the measured quantity among the nominations at that location. It will then updtate those meters in the measurement_data table to set the status as allocated. Security object GAS_SCHED_ALLOCATE_MEASUREMENT_QUANTITIES is required. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id - location to be allocated; -1 is a wildcard start_date, end_date - inclusive dates for allocation
- start_date -
- end_date -
- status_table - table to hold results. In V6.0R2 and above the structure of the output table is: Col 1) day, COL_TYPE_ENUM.COL_INT (gas day being allocated) Col 2) location, COL_TYPE_ENUM.COL_INT ( location ID being allocated) Col 3) pipeline, COL_TYPE_ENUM.COL_INT (Associated pipeline ID) Col 4) vol_type, COL_TYPE_ENUM.COL_INT (Volume type being allocated) Col 5) engy_qnty, COL_TYPE_ENUM.COL_INT (Energy quantity being allocated) Col 6) method, COL_TYPE_ENUM.COL_INT (Allocation Method being used) Col 7) error, COL_TYPE_ENUM.COL_STRING (Error Message) For each exception, there is a row in the table that is passed back to the calling script. Each row contains the data elements mentioned above. If there are no exceptions when allocating a particular day, an empty table should be returned for that day.

**Throws**
- OException

**AvsFunction:** NOM_AllocateMeasurementVolumes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval =1; Table status=Table.tableNew("status"); int start_date = OCalendar.parseString("1-may-2003"); int end_date = start_date; int location_id = 40041; // location of interest, or -1 for wildcard retval = GasScheduling.allocateMeasurementVolumes (location_id, start_date, end_date, status); status.viewTable(); } }

### `updateUnpathedNomImbalance`

```java
public static int updateUnpathedNomImbalance(int service_provider, int service_provider_deal_num, int day) throws OException
```

Calculated the unpathed nominations imbalance and populate and process the imbalance deal for a given service provider (pipeline), service provider deal number and for the given month. GUI: Gas Scheduling->Nom Creation screen. Tip: Create a script (as specified in example) and select the script thru script TED and run after selecting the service provider and contract. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_provider - service provider (pipeline). Default value of -1 means use all pipelines.
- service_provider_deal_num - service provider deal num. A default value -1 means to use all the contracts under the service provider
- day - month to process. The default is -1

**Throws**
- OException

**AvsFunction:** NOM_UpdateUnpathedNomImbalance

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int gas_day = -1, service_provider_deal_num = -1, service_provider = -1; Table page_controls, nomf_table, argt = Util.NULL_TABLE; int num_rows = argt.getNumRows(); // argt.viewTable(); if (num_rows > 0){ page_controls = argt.getTable("Page_Controls", 1); nomf_table = argt.getTable("Nomination", 1); service_provider_deal_num = nomf_table.getInt("service_provider_deal_num", 1); OConsole.oprint ("service_provider_deal_num = " + service_provider_deal_num + "\n"); gas_day = argt.getInt("Gas_Day", 1); OConsole.oprint("Gas Day: " + gas_day + "\n"); service_provider = page_controls.getInt("service_provider", 1); } GasScheduling.updateUnpathedNomImbalance(service_provider, service_provider_deal_num, gas_day); } }

### `getDealRanks`

```java
public static Table getDealRanks(int deal_num, int param_seq_num, int start_date, int end_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_num -
- param_seq_num -
- start_date -
- end_date -

**Throws**
- OException

**AvsFunction:** TRAN_GetDealRanks

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; int feb_01_2003 = 37651; int feb_29_2003 = 37679; int feb_05_2003 = 37655; int start_date = feb_01_2003; int end_date = feb_29_2003; int new_date = feb_05_2003; int deal_num = 23011; int psn = 1; int src_row; int new_row; int new_rank; Table rank_table; Table new_rank_table; rank_table = GasScheduling.getDealRanks(deal_num, psn, start_date, end_date); new_rank_table = rank_table.cloneTable(); // rank_table.viewTable(); new_rank = 15; src_row = rank_table.unsortedFindInt("effective_date", new_date); new_row = new_rank_table.addRow(); if (src_row > 0){ rank_table.copyRow(src_row, new_rank_table, new_row); new_rank_table.setInt("rank", new_row, new_rank); } else { new_rank_table.setInt("deal_num", new_row, deal_num); new_rank_table.setInt("psn", new_row, psn); new_rank_table.setInt("effective_date", new_row, new_date); new_rank_table.setInt("rank", new_row, new_rank); } // new_rank_table.viewTable(); ret_val = GasScheduling.setDealRanks(new_rank_table); // use ret_val for errror handeling rank_table.destroy(); new_rank_table.destroy(); } }

### `getDealRanks`

```java
public static Table getDealRanks(int deal_num, int param_seq_num, int start_date, int end_date, int fill_dates) throws OException
```

getDealRanks and setDealRanks will allow deal ranking processes to be automated via script rather than only set these values via the existing gMotion Deal Ranking Screen. this applies for gMotion only. Security: Security Privilege 43006 is required to run TRAN_GetDealRank Security Privilege 43016 is required to run TRAN_SetDealRank GUI: gMotion Deal Ranking screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_num - the deal for which the rank should be returned.
- param_seq_num - the side of the deal for which the rank should be returned. This value can only be physical legs of a deal (e.g. 1, 3, 5, etc.).
- start_date - Start Date - The start date for which the rank is requested.
- end_date - End Date - The end date for which the rank is requested.
- fill_dates - Optional, default FALSE. If true return one row for each date. If false return one row for the first date and for each date that contains an entry in gas_phys_deal_rank table.

**Throws**
- OException

**AvsFunction:** TRAN_GetDealRanks

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; int feb_01_2003 = 37651; int feb_29_2003 = 37679; int feb_05_2003 = 37655; int fill_dates = 0; int start_date = feb_01_2003; int end_date = feb_29_2003; int new_date = feb_05_2003; int deal_num = 23011; int psn = 1; int src_row; int new_row; int new_rank; Table rank_table; Table new_rank_table; rank_table = GasScheduling.getDealRanks(deal_num, psn, start_date, end_date, fill_dates); new_rank_table = rank_table.cloneTable(); // rank_table.viewTable(); new_rank = 15; src_row = rank_table.unsortedFindInt("effective_date", new_date); new_row = new_rank_table.addRow(); if (src_row > 0){ rank_table.copyRow(src_row, new_rank_table, new_row); new_rank_table.setInt("rank", new_row, new_rank); } else { new_rank_table.setInt("deal_num", new_row, deal_num); new_rank_table.setInt("psn", new_row, psn); new_rank_table.setInt("effective_date", new_row, new_date); new_rank_table.setInt("rank", new_row, new_rank); } // new_rank_table.viewTable(); ret_val = GasScheduling.setDealRanks(new_rank_table); // use ret_val for errror handeling rank_table.destroy(); new_rank_table.destroy(); } }

### `setDealRanks`

```java
public static int setDealRanks( Table ranks_table) throws OException
```

getDealRanks and setDealRanks will allow deal ranking processes to be automated via script rather than only set these values via the existing gMotion Deal Ranking Screen this applies for gMotion only. Security: Security Privilege 43006 is required to run TRAN_GetDealRank Security Privilege 43016 is required to run TRAN_SetDealRank GUI: gMotion Deal Ranking screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ranks_table - Table , table or clone of table returned from getDealRanks .

**Throws**
- OException

**AvsFunction:** TRAN_SetDealRanks

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; int feb_01_2003 = 37651; int feb_29_2003 = 37679; int feb_05_2003 = 37655; int fill_dates = 0; int start_date = feb_01_2003; int end_date = feb_29_2003; int new_date = feb_05_2003; int deal_num = 23011; int psn = 1; int src_row; int new_row; int new_rank; Table rank_table; Table new_rank_table; rank_table = GasScheduling.getDealRanks(deal_num, psn, start_date, end_date, fill_dates); new_rank_table = rank_table.cloneTable(); // rank_table.viewTable(); new_rank = 15; src_row = rank_table.unsortedFindInt("effective_date", new_date); new_row = new_rank_table.addRow(); if (src_row > 0){ rank_table.copyRow(src_row, new_rank_table, new_row); new_rank_table.setInt("rank", new_row, new_rank); } else { new_rank_table.setInt("deal_num", new_row, deal_num); new_rank_table.setInt("psn", new_row, psn); new_rank_table.setInt("effective_date", new_row, new_date); new_rank_table.setInt("rank", new_row, new_rank); } // new_rank_table.viewTable(); ret_val = GasScheduling.setDealRanks(new_rank_table); // use ret_val for errror handeling rank_table.destroy(); new_rank_table.destroy(); } }

### `getVolumeByTranNum`

```java
public static Table getVolumeByTranNum( VOLUME_TYPE volumeType, int tranNumQueryId, int startDate, int endDate) throws OException
```

Retrieves volumes associated with the tran numbers submitted via the Query Id for the date range provided in the form of a table. The returned table contains the following columns: deal_tracking_num tran_num ins_num ins_type (may contain user instrument types, which will align with the values in the base_ins_type column) base_ins_type (base instrument types only) delivery_id schedule_id unit volume_type bav_flag pricing_level param_seq_num (when pricing level is location, otherwise 0) param_seq_num_1 (when pricing level is deal, otherwise 0) profile_seq_num pay_rec is_balance gmt_start_date_time gmt_end_date_time volume (full day volume amount) fuel (full day fuel amount) pipeline_id receipt_location_id delivery_location_id ASSOCIATED_GUI_PROCESS: Part of Pricing Details that provides volume information MINIMUM_SYSTEM_VERSION: V19_0

**Parameters**
- volumeType - Volume Type enum value that is valid and enabled for gMotion, including VOLUME_TYPE_BAV
- tranNumQueryId - The integer query_id representing a list of transaction numbers to query against
- startDate - The julian date value for the start date of the effective time period. Set this to 0 to query without a start date.
- endDate - The julian date value for the end date of the effective time period. Set this to 0 to query without an end date.

**Returns:** Table

**Throws**
- OException - Throws exception if Volume Type is invalid, or if date values are invalid

**AvsFunction:** NOM_GetVolumeByTranNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tVolumeByTranNumTrading = null; Table tVolumeByTranNumBav = null; int iStartDate = 39081; // 01-Jan-2007 int iEndDate = 44203; // 31-Dec-2020 int tranNumQid = 0; VOLUME_TYPE vtTrading = VOLUME_TYPE.VOLUME_TYPE_TRADING; VOLUME_TYPE vtBav = VOLUME_TYPE.VOLUME_TYPE_BAV; // set up tran num query_result tables Table tranNumTable = Table.tableNew("tranNumTable"); tranNumTable.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tranNumTable.addNumRows(2); tranNumTable.setInt(1, 1, 31270); tranNumTable.setInt(1, 2, 39148); try { tranNumQid = Query.tableQueryInsert(tranNumTable, 1); tVolumeByTranNumTrading = GasScheduling.getVolumeByTranNum(vtTrading, tranNumQid, iStartDate, iEndDate); tVolumeByTranNumTrading.viewTable(); tVolumeByTranNumBav = GasScheduling.getVolumeByTranNum(vtBav, tranNumQid, iStartDate, iEndDate); tVolumeByTranNumBav.viewTable(); if (tranNumQid > 0) { Query.clear(tranNumQid); } } catch (OException oe) { OConsole.oprint("Test Failure:" + oe.getMessage()); } finally { if (tranNumTable != null) { tranNumTable.dispose(); tranNumTable = null; } if (tVolumeByTranNumTrading != null) { tVolumeByTranNumTrading.dispose(); tVolumeByTranNumTrading = null; } if (tVolumeByTranNumBav != null) { tVolumeByTranNumBav.dispose(); tVolumeByTranNumBav = null; } } } }

### `getVolumeByDeliveryId`

```java
public static Table getVolumeByDeliveryId( VOLUME_TYPE volumeType, int deliveryIdQueryId, int startDate, int endDate) throws OException
```

Retrieve volumes associated to the delivery_id numbers submitted via the Query Id for the date range provided in the form of a table. The returned table contains the following columns: deal_tracking_num tran_num ins_num ins_type (could contain user instrument types) base_ins_type (system instrument types only) delivery_id schedule_id unit volume_type bav_flag pricing_level param_seq_num (when pricing level is location, otherwise 0) param_seq_num_1 (when pricing level is deal, otherwise 0) profile_seq_num pay_rec is_balance gmt_start_date_time gmt_end_date_time volume (full day volume amount) fuel (full day fuel amount) pipeline_id receipt_location_id delivery_location_id ASSOCIATED_GUI_PROCESS: Part of Pricing Details that provides volume information MINIMUM_SYSTEM_VERSION: V19_0

**Parameters**
- volumeType - Volume Type enum value that is valid and enabled for gMotion, including VOLUME_TYPE_BAV
- deliveryIdQueryId - The integer query_id representing a list of delivery_id values to query against
- startDate - The julian date value for the start date of the effective time period. Set this to 0 to query without a start date.
- endDate - The julian date value for the end date of the effective time period. Set this to 0 to query without an end date.

**Returns:** Table

**Throws**
- OException - Throws exception if Volume Type is invalid, or if date values are invalid

**AvsFunction:** NOM_GetVolumeByDeliveryId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tVolumeByDeliveryIdTrading = null; Table tVolumeByDeliveryIdBav = null; int iStartDate = 39081; // 01-Jan-2007 int iEndDate = 44203; // 31-Dec-2020 int deliveryIdQid = 0; VOLUME_TYPE vtBav = VOLUME_TYPE.VOLUME_TYPE_BAV; VOLUME_TYPE vtNominated = VOLUME_TYPE.VOLUME_TYPE_NOMINATED; // set up delivery id query_result tables Table deliveryIdTable = Table.tableNew("deliveryIdTable"); deliveryIdTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIdTable.addNumRows(2); deliveryIdTable.setInt(1, 1, 20470); deliveryIdTable.setInt(1, 2, 20467); try { deliveryIdQid = Query.tableQueryInsert(deliveryIdTable, 1); tVolumeByDeliveryIdTrading = GasScheduling.getVolumeByDeliveryId(vtNominated, deliveryIdQid, iStartDate, iEndDate); tVolumeByDeliveryIdTrading.viewTable(); tVolumeByDeliveryIdBav = GasScheduling.getVolumeByDeliveryId(vtBav, deliveryIdQid, iStartDate, iEndDate); tVolumeByDeliveryIdBav.viewTable(); if (deliveryIdQid > 0) { Query.clear(deliveryIdQid); } } catch (OException oe) { OConsole.oprint("Test Failure:" + oe.getMessage()); } finally { if (deliveryIdTable != null) { deliveryIdTable.dispose(); deliveryIdTable = null; } if (tVolumeByDeliveryIdTrading != null) { tVolumeByDeliveryIdTrading.dispose(); tVolumeByDeliveryIdTrading = null; } if {tVolumeByDeliveryIdBav != null) { tVolumeByDeliveryIdBav.dispose(); tVolumeByDeliveryIdBav = null; } } } }

### `sendRecommendedPathsData`

```java
public static OLF_RETURN_CODE sendRecommendedPathsData(java.lang.String service_name, java.lang.String data, Table response) throws OException
```

No description documented.

**Throws**
- OException

### `sendGasPipelineEDIData`

```java
public static OLF_RETURN_CODE sendGasPipelineEDIData(java.lang.String service_name, java.lang.String data, Table response) throws OException
```

No description documented.

**Throws**
- OException

### `processEDIQuickResponse`

```java
public static OLF_RETURN_CODE processEDIQuickResponse(int delivery_id, GAS_PIPELINE_EDI_STATUS_ENUM status, java.lang.String message, java.lang.String nom_tracking_id, int nom_version_num, java.lang.String json_message) throws OException
```

Processes data received from the ION Hub EDI spot, and updates the nomination with the current Quick Response status MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - Delivery ID of the nomination being updated by EDI
- status - GAS_PIPELINE_EDI_STATUS_ENUM status to be set on the nomb
- message - String description of additional data that corresponds with the status from EDI
- nom_tracking_id - Nomination ID from Pipeline
- nom_version_num - Nom Version corresponding to this EDI message
- json_message - Raw JSON string for EDI message

**Returns:** OLF_RETURN_CODE

**Throws**
- OException

**AvsFunction:** script_gas_pipeline_edi_process_quick_response

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 123; GAS_PIPELINE_EDI_STATUS_ENUM status = GAS_PIPELINE_EDI_STATUS_REJECTED; String errorMsg = "Nomination rejected because of error code 123"; GasScheduling.processEDIQuickResponse(deliveryId, status, errorMsg, "ABCD", 2, "JSON example"); } }

### `processEDIScheduledQuantity`

```java
public static OLF_RETURN_CODE processEDIScheduledQuantity( Table quantity_table) throws OException
```

Processes data received from the ION Hub EDI spot, and updates the nomination with the current scheduled quantity data MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- quantity_table - Table following the column convention of database table comm_sched_edi_quantity

**Returns:** OLF_RETURN_CODE

**Throws**
- OException

**AvsFunction:** script_gas_pipeline_edi_process_scheduled_quantity

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table commSchedEdiQuantity = Table.tableNew("schedQty"); // Build table that will match column formatting in database table comm_sched_edi_quantity // Pass table on to core for processing and updating of nominations GasScheduling.processEDIScheduledQuantity(commSchedEdiQuantity); commSchedEdiQuantity.destroy(); } }

### `sendGasPipelineEDISendList`

```java
public static OLF_RETURN_CODE sendGasPipelineEDISendList( Table send_list_table, Table response) throws OException
```

Sends list of Nominations contained in send_list_table to the ION Hub EDI spot for submission to EDI MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- send_list_table - Table of delivery_ids that will be sent to the ION Hub EDI spot to submit the nominations to EDI
- response - Response messages from EDI

**Returns:** OLF_RETURN_CODE

**Throws**
- OException

**AvsFunction:** script_gas_pipeline_edi_send_list

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sendListTable = Table.tableNew("sendLIst"); Table response = Table.tableNew(); sendListTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); sendListTable.addNumRows(2); sendListTable.setInt(1, 1, 123); sendListTable.setInt(1, 2, 456); // Send list of nominations to ION Hub GasScheduling.processEDIScheduledQuantity(sendListTable, response); String statusMsg = response.getString(response, "output", 1); OConsole.oprint("Submitting nominations to ION Hub EDI " + statusMsg + "\n"); sendListTable.destroy(); response.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval =1; Table status=Table.tableNew("status"); int start_date = OCalendar.parseString("1-may-2003"); int end_date = start_date; int location_id = 40041; // location of interest, or -1 for wildcard retval = GasScheduling.allocateMeasurementVolumes (location_id, start_date, end_date, status); status.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int gas_day = -1, service_provider_deal_num = -1, service_provider = -1; Table page_controls, nomf_table, argt = Util.NULL_TABLE; int num_rows = argt.getNumRows(); // argt.viewTable(); if (num_rows > 0){ page_controls = argt.getTable("Page_Controls", 1); nomf_table = argt.getTable("Nomination", 1); service_provider_deal_num = nomf_table.getInt("service_provider_deal_num", 1); OConsole.oprint ("service_provider_deal_num = " + service_provider_deal_num + "\n"); gas_day = argt.getInt("Gas_Day", 1); OConsole.oprint("Gas Day: " + gas_day + "\n"); service_provider = page_controls.getInt("service_provider", 1); } GasScheduling.updateUnpathedNomImbalance(service_provider, service_provider_deal_num, gas_day); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; int feb_01_2003 = 37651; int feb_29_2003 = 37679; int feb_05_2003 = 37655; int start_date = feb_01_2003; int end_date = feb_29_2003; int new_date = feb_05_2003; int deal_num = 23011; int psn = 1; int src_row; int new_row; int new_rank; Table rank_table; Table new_rank_table; rank_table = GasScheduling.getDealRanks(deal_num, psn, start_date, end_date); new_rank_table = rank_table.cloneTable(); // rank_table.viewTable(); new_rank = 15; src_row = rank_table.unsortedFindInt("effective_date", new_date); new_row = new_rank_table.addRow(); if (src_row > 0){ rank_table.copyRow(src_row, new_rank_table, new_row); new_rank_table.setInt("rank", new_row, new_rank); } else { new_rank_table.setInt("deal_num", new_row, deal_num); new_rank_table.setInt("psn", new_row, psn); new_rank_table.setInt("effective_date", new_row, new_date); new_rank_table.setInt("rank", new_row, new_rank); } // new_rank_table.viewTable(); ret_val = GasScheduling.setDealRanks(new_rank_table); // use ret_val for errror handeling rank_table.destroy(); new_rank_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; int feb_01_2003 = 37651; int feb_29_2003 = 37679; int feb_05_2003 = 37655; int fill_dates = 0; int start_date = feb_01_2003; int end_date = feb_29_2003; int new_date = feb_05_2003; int deal_num = 23011; int psn = 1; int src_row; int new_row; int new_rank; Table rank_table; Table new_rank_table; rank_table = GasScheduling.getDealRanks(deal_num, psn, start_date, end_date, fill_dates); new_rank_table = rank_table.cloneTable(); // rank_table.viewTable(); new_rank = 15; src_row = rank_table.unsortedFindInt("effective_date", new_date); new_row = new_rank_table.addRow(); if (src_row > 0){ rank_table.copyRow(src_row, new_rank_table, new_row); new_rank_table.setInt("rank", new_row, new_rank); } else { new_rank_table.setInt("deal_num", new_row, deal_num); new_rank_table.setInt("psn", new_row, psn); new_rank_table.setInt("effective_date", new_row, new_date); new_rank_table.setInt("rank", new_row, new_rank); } // new_rank_table.viewTable(); ret_val = GasScheduling.setDealRanks(new_rank_table); // use ret_val for errror handeling rank_table.destroy(); new_rank_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tVolumeByTranNumTrading = null; Table tVolumeByTranNumBav = null; int iStartDate = 39081; // 01-Jan-2007 int iEndDate = 44203; // 31-Dec-2020 int tranNumQid = 0; VOLUME_TYPE vtTrading = VOLUME_TYPE.VOLUME_TYPE_TRADING; VOLUME_TYPE vtBav = VOLUME_TYPE.VOLUME_TYPE_BAV; // set up tran num query_result tables Table tranNumTable = Table.tableNew("tranNumTable"); tranNumTable.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tranNumTable.addNumRows(2); tranNumTable.setInt(1, 1, 31270); tranNumTable.setInt(1, 2, 39148); try { tranNumQid = Query.tableQueryInsert(tranNumTable, 1); tVolumeByTranNumTrading = GasScheduling.getVolumeByTranNum(vtTrading, tranNumQid, iStartDate, iEndDate); tVolumeByTranNumTrading.viewTable(); tVolumeByTranNumBav = GasScheduling.getVolumeByTranNum(vtBav, tranNumQid, iStartDate, iEndDate); tVolumeByTranNumBav.viewTable(); if (tranNumQid > 0) { Query.clear(tranNumQid); } } catch (OException oe) { OConsole.oprint("Test Failure:" + oe.getMessage()); } finally { if (tranNumTable != null) { tranNumTable.dispose(); tranNumTable = null; } if (tVolumeByTranNumTrading != null) { tVolumeByTranNumTrading.dispose(); tVolumeByTranNumTrading = null; } if (tVolumeByTranNumBav != null) { tVolumeByTranNumBav.dispose(); tVolumeByTranNumBav = null; } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tVolumeByDeliveryIdTrading = null; Table tVolumeByDeliveryIdBav = null; int iStartDate = 39081; // 01-Jan-2007 int iEndDate = 44203; // 31-Dec-2020 int deliveryIdQid = 0; VOLUME_TYPE vtBav = VOLUME_TYPE.VOLUME_TYPE_BAV; VOLUME_TYPE vtNominated = VOLUME_TYPE.VOLUME_TYPE_NOMINATED; // set up delivery id query_result tables Table deliveryIdTable = Table.tableNew("deliveryIdTable"); deliveryIdTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIdTable.addNumRows(2); deliveryIdTable.setInt(1, 1, 20470); deliveryIdTable.setInt(1, 2, 20467); try { deliveryIdQid = Query.tableQueryInsert(deliveryIdTable, 1); tVolumeByDeliveryIdTrading = GasScheduling.getVolumeByDeliveryId(vtNominated, deliveryIdQid, iStartDate, iEndDate); tVolumeByDeliveryIdTrading.viewTable(); tVolumeByDeliveryIdBav = GasScheduling.getVolumeByDeliveryId(vtBav, deliveryIdQid, iStartDate, iEndDate); tVolumeByDeliveryIdBav.viewTable(); if (deliveryIdQid > 0) { Query.clear(deliveryIdQid); } } catch (OException oe) { OConsole.oprint("Test Failure:" + oe.getMessage()); } finally { if (deliveryIdTable != null) { deliveryIdTable.dispose(); deliveryIdTable = null; } if (tVolumeByDeliveryIdTrading != null) { tVolumeByDeliveryIdTrading.dispose(); tVolumeByDeliveryIdTrading = null; } if {tVolumeByDeliveryIdBav != null) { tVolumeByDeliveryIdBav.dispose(); tVolumeByDeliveryIdBav = null; } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 123; GAS_PIPELINE_EDI_STATUS_ENUM status = GAS_PIPELINE_EDI_STATUS_REJECTED; String errorMsg = "Nomination rejected because of error code 123"; GasScheduling.processEDIQuickResponse(deliveryId, status, errorMsg, "ABCD", 2, "JSON example"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table commSchedEdiQuantity = Table.tableNew("schedQty"); // Build table that will match column formatting in database table comm_sched_edi_quantity // Pass table on to core for processing and updating of nominations GasScheduling.processEDIScheduledQuantity(commSchedEdiQuantity); commSchedEdiQuantity.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sendListTable = Table.tableNew("sendLIst"); Table response = Table.tableNew(); sendListTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); sendListTable.addNumRows(2); sendListTable.setInt(1, 1, 123); sendListTable.setInt(1, 2, 456); // Send list of nominations to ION Hub GasScheduling.processEDIScheduledQuantity(sendListTable, response); String statusMsg = response.getString(response, "output", 1); OConsole.oprint("Submitting nominations to ION Hub EDI " + statusMsg + "\n"); sendListTable.destroy(); response.destroy(); } }
```

## Provenance

Embedded pages: `GasScheduling.html`, `GasScheduling_1.html`
