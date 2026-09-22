# Risk

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Risk extends java.lang.Object`

This class contains methods for interfacing with the Risk modules.

## Constructors

### `Risk`

```java
public Risk()
```

No description documented.

## Methods

### `retrieveCurrentUsages`

```java
public static int retrieveCurrentUsages( Table usage_table, int requested_exp_defn_id, Table selection_criteria) throws OException
```

This function has been replaced with the functions CREDIT_RetrieveUsages() and RISK_RetrieveUsages(). Retrieve the current deal exposure information and risk line usage information from the risk engine for a given exposure definition and optional selection criteria. This function replaces the function Retrieve_Current_Credit_Risk_Usages(). Security Privilege 3310 is required. Risk usages and deal exposures can also be obtained in the Risk Manager. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- usage_table - new, empty table used to hold return data.
- requested_exp_defn_id - the exposure definition id
- selection_criteria - Optional Argument. Pass in an empty table or a table used to select a subset of the risk lines (ex. for only a single portfolio). selection_criteria is a 2 column table containing "criteria_type" (COL_TYPE_ENUM.COL_INT) and criteria_value (COL_TYPE_ENUM.COL_INT). SHM_USR_TABLES_ENUM.RSK_VALUE_TYPES reference table contains valid criteria types.

**Returns:** One (1) on success, or zero (0) on error. The usage_table argument passed in will be populated with the following: 1. exp_defn_id - exposure definition id 2. deal_exposures - table containing deal_num, exp_line_id, exposure 3. line_usages - table containing exp_line_id, limit, usage

**Throws**
- OException

**AvsFunction:** RISK_RetrieveCurrentUsages

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type, criteria_value; Table usage_table, selection_criteria; // Get usages for a given portfolio criteria_type = 11; // portfolio criteria_value = 20017; // portfolio of interest usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); selection_criteria.addCol( "criteria_type", COL_TYPE_ENUM.COL_INT); selection_criteria.addCol( "criteria_value", COL_TYPE_ENUM.COL_INT); selection_criteria.addRow(); selection_criteria.setInt( "criteria_type", 1, criteria_type); selection_criteria.setInt( "criteria_value", 1, criteria_value); Risk.retrieveCurrentUsages(usage_table, 20001, selection_criteria); usage_table.viewTable(); } }

### `startMonitoring`

```java
public static int startMonitoring(java.lang.String exposure_definition_name) throws OException
```

This function starts monitoring the given exposure definition. This function would typically be used to restart monitoring a risk definition that may have been stopped (with stopMonitoring ()) during end-of-day processing. Security Privilege 3330 is required. Monitoring can be started from the Risk Manager browser or menu item. This function behaves differently, depending on whether it is pre- or post-V60. Versions V53R2 and below: This function RESTARTs monitoring: 1. STOP the exposure definition currently monitored 2. START monitoring the exposure definition Versions V60 and above: There is no restart; monitoring is continuous. As such, it will not stop monitoring an already monitored exposure definition. To explicitly restart monitoring of an exposure definition, stopMonitoring and startMonitoring should be used.

**Parameters**
- exposure_definition_name - Risk exposure definition to start monitoring.

**Returns:** One (1) on success, or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** RISK_StartMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop risk monitoring during eod processing Risk.stopMonitoring("MTM Exposure"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Resume risk monitoring after eod processing Risk.startMonitoring("MTM Exposure"); } }

### `stopMonitoring`

```java
public static int stopMonitoring(java.lang.String exposure_definition_name) throws OException
```

This function stops monitoring the given exposure definition. This function would typically be used to stop monitoring a definition during end-of-day processing, as monitoring services may hinder performance. Security Privilege 3330 is required. Monitoring can be stopped from the Risk Manager browser or menu item.

**Parameters**
- exposure_definition_name - Risk exposure definition to stop monitoring.

**Returns:** One (1) on success, or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** RISK_StopMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop risk monitoring during eod processing Risk.stopMonitoring("MTM Exposure"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Resume risk monitoring after eod processing Risk.startMonitoring("MTM Exposure"); } }

### `runBatchTask`

```java
public static int runBatchTask(java.lang.String exposure_definition_name) throws OException
```

This function will restart the batch task on the Risk Engine server for the given exposure definition. The batch task is started while the exposure definition stays online. This function could be used in a script job defined in a services manager workflow to schedule the rebatching of risk definitions. Prerequisites: This function will only restart a definition that is online. It will not start monitoring the definition if it is offline. Security: Security privilege 3330 is required.

**Parameters**
- exposure_definition_name - the name of the online exposure definition.

**Returns:** 1 - Success 0 - Failure

**Throws**
- OException

**AvsFunction:** RISK_RunBatchTask

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Risk.runBatchTask("RiskExposure"); } }

### `suspendMonitoring`

```java
public static int suspendMonitoring() throws OException
```

This function temporarily suspends all risk monitoring for the current script execution. Monitoring will be resumed when either resumeMonitoring () is called or the script terminates. This function would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. Security Privilege 3340 is required.

**Returns:** 1 - success 0 - failure

**Throws**
- OException

**AvsFunction:** RISK_SuspendMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend risk monitoring during deal import Risk.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume risk monitoring after deal import Risk.resumeMonitoring(); } }

### `resumeMonitoring`

```java
public static void resumeMonitoring() throws OException
```

This function resumes all risk monitoring for the current script execution. Monitoring may have been suspended with the suspendMonitoring () call, which would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. If monitoring is suspended throughout the execution of the script, then this call is optional, as the monitoring will automatically be resumed upon the execution of the next script.

**Throws**
- OException

**AvsFunction:** RISK_ResumeMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend risk monitoring during deal import Risk.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume risk monitoring after deal import Risk.resumeMonitoring(); } }

### `createLimitTable`

```java
public static Table createLimitTable() throws OException
```

This function creates a table that is used as an argument to the setLimits function.

**Returns:** Returns a table with the Limit Table Structure: t = tableNew ("limit_details"); addCol (t, "exp_line_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_type", COL_TYPE_ENUM.COL_INT); addCol (t, "limit", COL_TYPE_ENUM.COL_DOUBLE); addCol (t, "start_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "end_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "description", COL_TYPE_ENUM.COL_STRING); addCol (t, "status", COL_TYPE_ENUM.COL_INT); addCol (t, "next_review_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "user_limit_type_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_action", COL_TYPE_ENUM.COL_INT); The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RISK_CreateLimitTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int retval, row; // Add a new temporary limit for 5 days t = Risk.createLimitTable(); row = t.addRow(); t.setInt( "exp_line_id", row, 21168); t.setInt( "limit_id", row, 31265); t.setInt( "limit_type", row, 1); t.setDouble( "limit", row, 7000000); t.setDateTimeByParts( "start_date", row, 0, 0); t.setDateTimeByParts( "end_date", row, OCalendar.today() + 5, 0); t.setString( "description", row, ""); t.setInt( "status", row, 1); t.setDateTimeByParts( "next_review_date", row, OCalendar.today() + 5, 0); t.setInt( "limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); retval = Risk.setLimits(t); OConsole.oprint("retval = " + retval + "\n"); } }

### `setLimits`

```java
public static int setLimits( Table limit_table) throws OException
```

This function allows any attribute of a limit (i.e.. limit amount, limit type, start date, end date, etc) to be set on an existing limit on an existing risk line. New limits can also be added to existing risk lines. ASSOCIATED_GUI_PROCESS: Risk limits can also be set in the Risk Manager -> Set/View Limits (inquiry screen) -> Limit Detail screen. SECURITY: Security Privilege 3320 is required.

**Parameters**
- limit_table - created from createLimitTable (). Each row in the table represents the limit details to be set by setLimits . If the limit_id column is zero, the row represents a new limit. The exp_line_id column must represent an existing risk line. Limit Table Structure: t = tableNew ("limit_details"); addCol (t, "exp_line_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_type", COL_TYPE_ENUM.COL_INT); addCol (t, "limit", COL_TYPE_ENUM.COL_DOUBLE); addCol (t, "start_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "end_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "description", COL_TYPE_ENUM.COL_STRING); addCol (t, "status", COL_TYPE_ENUM.COL_INT); addCol (t, "next_review_date", COL_TYPE_ENUM.COL_DATE_TIME);

**Returns:** 1 - Success 0 - Failure

**Throws**
- OException

**AvsFunction:** RISK_SetLimits

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int row, retval; // Add a new temporary limit for 5 days t = Risk.createLimitTable(); row = t.addRow(); t.setInt( "exp_line_id", row, 21168); t.setInt( "limit_id", row, 31265); t.setInt( "limit_type", row, 1); t.setDouble( "limit", row, 7000000); t.setDateTimeByParts( "start_date", row, 0, 0); t.setDateTimeByParts( "end_date", row, OCalendar.today() + 5, 0); t.setString( "description", row, ""); t.setInt( "status", row, 1); t.setDateTimeByParts( "next_review_date", row, OCalendar.today() + 5, 0); t.setInt( "limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); retval = Risk.setLimits(t); OConsole.oprint("retval = " + retval + "\n"); } }

### `retrieveOnlineStatus`

```java
public static Table retrieveOnlineStatus() throws OException
```

Retrieves online (monitoring) status for risk exposure definitions by sending a request to the risk engine. Prerequisites: Risk Engine should be running

**Returns:** SUCCESS: freeable Table containing the cols exp_defn_id, monitor_status, monitor_status_str FAILURE: NULL_TABLE

**Throws**
- OException

**AvsFunction:** RISK_RetrieveOnlineStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table monitorStatusInfo = Risk.retrieveOnlineStatus(); monitorStatusInfo.viewTable(); monitorStatusInfo.destroy(); } }

### `populateLimitTable`

```java
public static int populateLimitTable( Table limit_table, Table exp_line_list) throws OException
```

This function that will populate a limit table created by createLimitTable () given a list of exposure line ids. Available in versions 70R6+ Use this function to populate the script table with existing limit information from the database. This will include Limit Info columns if applicable. Only fields requiring change need to be modified before setLimits () is called to set modified limit fields. Prerequisites: createLimitTable () must be called to create the table template (empty table) before calling this function.

**Parameters**
- limit_table - empty table created by createLimitTable ()
- exp_line_list - one column table populated with exp_line_ids

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful

**Throws**
- OException

**AvsFunction:** RISK_PopulateLimitTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table expLineList, newLimitDetails; expLineList = Table.tableNew(); expLineList.addCol( "exp_line_id", COL_TYPE_ENUM.COL_INT); expLineList.setInt( 1, expLineList.addRow(), 62334); expLineList.setInt( 1, expLineList.addRow(), 62335); newLimitDetails = Risk.createLimitTable(); try { Risk.populateLimitTable(newLimitDetails, expLineList); } catch(OException oerr) { OConsole.oprint("\npopulateLimitTable error: " + oerr.getMessage() + "\n"); newLimitDetails.destroy(); Util.exitFail(); } finally { expLineList.destroy(); } if (newLimitDetails.getNumRows() < 1) { OConsole.oprint("\nError: Less than 1 row in the table\n"); newLimitDetails.destroy(); Util.exitFail(); } newLimitDetails.setDouble("limit", 1, 21.0); newLimitDetails.setDouble("limit", 2, 22.0); // Fill Limit Info Cols newLimitDetails.setInt("IntType", 1, 21); newLimitDetails.setDouble("DoubleType", 1, 21.0); newLimitDetails.setInt("IntType", 2, 22); newLimitDetails.setDouble("DoubleType", 2, 22.0); // Set new Limits Risk.setLimits(newLimitDetails); newLimitDetails.destroy(); } }

### `tranQuickRiskCheck`

```java
public static Table tranQuickRiskCheck( Transaction tran) throws OException
```

This function is similar to using the Risk -> Quick Risk Check option from a transaction processing window. The function returns a table with the results of the check. Either the errmsg or the result table may be populated in the returned table, but not both. A successful return does not always indicate that a result table follows. For example, the transaction may be filtered which is not an error, but a result table will not be generated. Quick risk checks can also be performed from every deal entry screen in the system. ASSOCIATED_GUI_PROCESS: This function is similar to using the Risk -> Quick Risk Check option from a transaction processing window.

**Parameters**
- tran - An object reference to a Transaction object for which a quick risk check will be performed.

**Returns:** A table with one (1) row and four (4) columns: retval (COL_TYPE_ENUM.COL_INT), A success/failure flag where 1=success and 0=failure. deal_num(COL_TYPE_ENUM.COL_INT), The deal_tracking_num of the transaction being checked, or zero (0)if the transaction has not been saved in the database. errmsg (COL_TYPE_ENUM.COL_STRING), The processing message. May be empty. results (COL_TYPE_ENUM.COL_TABLE), A table with the credit check results. May be empty. The table contains information similar to that on a Risk Check window. In V90R1+, the return value has changed: A table with one (1) row and five (5) columns: retval (COL_TYPE_ENUM.COL_INT), a success/failure flag where 1=success and 0=failure. deal_num (COL_TYPE_ENUM.COL_INT), the deal_tracking_num of the transaction being checked, or zero (0)if the transaction has not been saved in the database. errmsg (COL_TYPE_ENUM.COL_STRING), the processing message. May be empty. results (COL_TYPE_ENUM.COL_TABLE), a table with the risk check results. May be empty. The table contains information similar to that on a Risk Check window. quick_credit_risk_status (COL_TYPE_ENUM.COL_INT) holds the status of highest severity resulting from the Quick Risk Check. This value is tied to the quick_credit_risk_status database reference table. Note that this value is valid only if the retval return value is 1 (success). The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException - This method will throw an OException upon failure.

**AvsFunction:** TRAN_QuickRiskCheck

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table risk_check_results; int tran_num; tran_num = 29999; tran = Transaction.retrieve(tran_num); //Retrieve Credit Information based on Transaction 29999 risk_check_results = Risk.tranQuickRiskCheck(tran); risk_check_results.viewTable(); tran.destroy(); risk_check_results.destroy(); } }

### `isPreCheckRunning`

```java
public static int isPreCheckRunning() throws OException
```

No description documented.

**Throws**
- OException

### `isDealCheckRunning`

```java
public static int isDealCheckRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. Context: This function should only be used in a credit script (batch script, deal script, or update script).

**Returns:** Returns 1 indicating the script is running a while booking a deal. Otherwise returns 0.

**Throws**
- OException

**AvsFunction:** CREDIT_IsDealCheckRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isDealCheckRunning() != 0){ OConsole.oprint("Credit Check running while booking a deal."); } } }

### `isBatchRunning`

```java
public static int isBatchRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. Context: This function should only be used in a credit script (batch script, deal script, or update script).

**Returns:** Returns 1 indicating the script is running a credit batch. Otherwise returns 0.

**Throws**
- OException

**AvsFunction:** CREDIT_IsBatchRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Risk.isBatchRunning() != 0){ OConsole.oprint("Credit Batch is running."); } } }

### `isUpdateScriptRunning`

```java
public static int isUpdateScriptRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. Context: This function should only be used in a credit script (batch script, deal script, or update script).

**Returns:** Returns 1 indicating the script is running a credit update script. Otherwise returns 0.

**Throws**
- OException

**AvsFunction:** CREDIT_IsUpdateScriptRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isUpdateScriptRunning() != 0){ OConsole.oprint("Credit Update script is running."); } } }

### `createInquiryTable`

```java
public static Table createInquiryTable( Table exposure_defs_selected, Table facilities_selected, Table parties_selected) throws OException
```

This function will perform a risk inquiry given a set of exposure definitions, facilities, and parties. This function returns the same data table that is displayed when viewing the Risk Inquiry Screen from the Risk Manager. If no exposure defs are passed in, all online risk exposure definitions are considered. If no facilities or parties are specified, then all facilities and parties are considered. Note the Usage field will be zero if the definition is offline or the credit engine is not running. This function returns the same data table as the Risk Inquiry Screen. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- exposure_defs_selected - is a table with a single integer column "exp_defn_id". This table holds the exposure definitions to be queried. No exposure definitions defaults to all online definitions.
- facilities_selected - is a table with a single integer column "facility_id". This table holds the facilities to be queried. No facilities selected defaults to all facilities.
- parties_selected - is a table with a single integer column "party_id". This table holds the parties to be queried. No parties selected defaults to all parties.

**Returns:** A table is returned with the following columns: ExposureDef, Facility, External Legal Entity + all other criteria columns, Available, Usage, TotalLimit, UnsecurerdLimit, TemporaryLimit(s), Collateral, Currency, %Used, ExpId ExposureDefId, FacilityId

**Throws**
- OException

**AvsFunction:** RISK_CreateInquiryTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exp_def, fac_def, parties, inquiry_table; // View all credit lines for a given exposure definition, id=20534 exp_def = Table.tableNew(); exp_def.addCol("exp_defn_id", COL_TYPE_ENUM.COL_INT); exp_def.addRow(); exp_def.setInt(1, 1, 20519); fac_def = Table.tableNew(); fac_def.addCol("facility_id", COL_TYPE_ENUM.COL_INT); parties = Table.tableNew(); parties.addCol("party_id", COL_TYPE_ENUM.COL_INT); inquiry_table = Credit.createInquiryTable(exp_def, fac_def, parties); inquiry_table.viewTable(); } }

### `getLimit`

```java
public static double getLimit(int exp_defn_id, int exp_line_id) throws OException
```

No description documented.

**Parameters**
- exp_defn_id -
- exp_line_id -

**Throws**
- OException

**AvsFunction:** RISK_GetLimit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Risk.getLimit(exp_defn_id, exp_line_id); usage_adj = Risk.getLimit(exp_defn_id, exp_line_id); } }

### `getLimit`

```java
public static double getLimit(int exp_defn_id, int exp_line_id, int limit_action) throws OException
```

Returns the sum of all the risk manager limits for the specified exposure definition (exp_defn_id), exposure line (exp_line_id) with the specified limit action. ASSOCIATED_GUI_PROCESS: Risk Manager monitor panel MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security privilege 3310 (View Risk Definitions) is required.

**Parameters**
- exp_defn_id - The risk exposure definition id.
- exp_line_id - The risk exposure line id.
- limit_action - Optional limit action; defaults to RSK_LIMIT_ACTION_ADJUST_LIMIT.

**Returns:** Returns the sum of all the risk manager limits for the specified exposure definition (exp_defn_id), exposure line (exp_line_id) with the specified limit action.

**Throws**
- OException

**AvsFunction:** RISK_GetLimit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Risk.getLimit(exp_defn_id, exp_line_id); usage_adj = Risk.getLimit(exp_defn_id, exp_line_id, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_USAGE.toInt()); } }

### `tranRiskCriteriaCheck`

```java
public static int tranRiskCriteriaCheck( Transaction tran, Table lines_hit) throws OException
```

Performs risk exposure definition criteria check on the specified transaction. This method can be used in any script even though the typical use case would be within an Operation Services pre-process script where based on the risk lines hit (affected) the deal can be blocked before a Risk engine is asked to evaluate the transaction. To retrieve a transaction to pass in as an argument to this method, Transaction.retrieve() should be used when the method is used generically while OpService.retrieveTran() should be used within Operation Services pre-process script. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - A transaction for which a criteria check will be performed.
- lines_hit - An empty table (as a result of Table.tableNew()) to be populated with risk exposure lines that would be affected by the transaction. The table will contain the following columns: ExposureDefinitionId - exposure definition id (int) FacilityId - facility id (int) ExpLineId - exposure line id (int) DefaultFacility - default facility flag (int, 1 or 0)

**Returns:** 1 - One or more lines are hit from at least one of the exposure definitions. 2 - No line, deal was filtered based on exposure defintion Criteria Filter from at least one of the exposure definitions. 0 - No line, deal was not filtered based on exposure definition Criteria Filter and does not hit any lines for any exposure definitions.

**Throws**
- OException

**AvsFunction:** RISK_CriteriaCheck

**Example:** import com.olf.openjvs.*; public class CriteriaCheckSampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table linesHit = null; try { tran = Transaction.retrieve(12345); linesHit = Table.tableNew(); int retval = Risk.tranRiskCriteriaCheck(tran, linesHit); if (retval == 1) linesHit.viewTable(); else OConsole.oprint("\nNo lines were hit.\n"); } catch (OException oe) { OConsole.oprint("\nERROR: Criteria Check Failed.\n"); OConsole.oprint(oe.getMessage()); } finally { tran.destroy(); linesHit.destroy(); } } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, int criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) ID of new internal business unit.
- unsecured_limit - Unsecured limit to set on exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); double unsecured_limit = 150.0; Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, int criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) ID of new internal business unit.
- unsecured_limit - Unsecured limit to set on exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueForAllCriteriaTypes

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, int criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) ID of new internal business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueDefault

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, int criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) ID of new internal business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueDefaultForAllCriteriaTypes

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, java.lang.String criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) Name of new internal business unit.
- unsecured_limit - Unsecured limit to set on exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; double unsecured_limit = 150.0; Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, java.lang.String criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) Name of new internal business unit.
- unsecured_limit - Unsecured limit to set on exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueForAllCriteriaTypesN

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, java.lang.String criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) Name of new internal business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueDefaultN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, java.lang.String criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Risk exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control market risk accounting for deals involving a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) Name of new internal business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** RISK_AddFacilityCriteriaValueDefaultForAllCriteriaTypesN

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `deleteFacilityCriteriaValue`

```java
public static int deleteFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, int criteria_value) throws OException
```

Deletes a criteria value from selected facility criteria of a Risk exposure definition. Deleting a criteria value will delete exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Exposure definition must be offline. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both Risk exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to delete. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to delete. ex) ID of external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** RISK_DeleteFacilityCriteriaValue

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }

### `deleteFacilityCriteriaValue`

```java
public static int deleteFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, java.lang.String criteria_value) throws OException
```

Deletes a criteria value from selected facility criteria of a Risk exposure definition. Deleting a criteria value will delete exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Exposure definition must be offline. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3300 - Risk Setup is required. The user should also belong to security group of both Risk exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Risk exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to delete. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to delete. ex) Name of external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** RISK_DeleteFacilityCriteriaValueN

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }

### `retrieveUsages`

```java
public static int retrieveUsages( Table usage_table, int requested_exp_defn_id, Table selection_criteria) throws OException
```

Retrieve the current deal exposure information and risk line usage information from the risk engine for a given exposure definition and optional selection criteria. This function replaces the function Retrieve_Current_Credit_Risk_Usages(). Security Privilege 3310 is required. Risk usages and deal exposures can also be obtained in the Risk Manager. This function is the preferred function to use over CREDIT_RetrieveCurrentUsages() and Retrieve_Current_Credit_Risk_Usages(). The new function CREDIT_RetrieveUsages() provides batch processing statuses from the credit engine. The batch processing status is placed in a column in the returned user_table. The column is called "batch_status" and will be set to one of the following: CREDIT_RISK_BATCH_STATUS_IN_PROGRESS - The batch is in progress (running for the first time) CREDIT_RISK_BATCH_STATUS_COMPLETED - Batch Completed or repeating or CREDIT/RISK_RunBatch() CREDIT_RISK_BATCH_STATUS_INITIALIZED - Failure during initializing CREDIT_RISK_BATCH_STATUS_FAILED - The batch failed CREDIT_RISK_BATCH_STATUS_DEFINITION_NOT_ONLINE - Queried Definition ID is not online CREDIT_RISK_BATCH_STATUS_NO_LINES_AFFECTED - No match for criteria specified MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- usage_table - new, empty table used to hold return data
- requested_exp_defn_id - the exposure definition id
- selection_criteria - Optional Argument. Pass in an empty table or a table used to select a subset of the risk lines (ex. for only a single portfolio). selection_criteria is a 2 column table containing "criteria_type" (COL_TYPE_ENUM.COL_INT) and criteria_value (COL_TYPE_ENUM.COL_INT). SHM_USR_TABLES_ENUM.RSK_VALUE_TYPES reference table contains valid criteria types.

**Returns:** The method returns: OLF_RETURN_SUCCEED on success. The methods throws an OException if it fails.

**Throws**
- OException

**AvsFunction:** RISK_RetrieveUsages

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetriveCurrentUsage implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type; int criteria_value; int retcode = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); Table usage_table; Table selection_criteria; OConsole.oprint("\n\n\n----------Hello from RetriveCurrentUsage ! ------------\n"); usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); try { // Risk retcode = Risk.retrieveUsages(usage_table, 20464, selection_criteria); } catch (OException e) { switch (e.getOlfReturnCode()) { case OLF_RETURN_RETRYABLE_ERROR: OConsole.oprint("An exception occurred. OLF_RETURN_RETRYABLE_FAILURE, Batch is Running Try Later." + e.getLocalizedMessage() + "\n"); break; default: OConsole.oprint("An exception occurred. <" + e.getRetcode() + "> " + e.getLocalizedMessage() + "\n"); break; } usage_table.destroy(); selection_criteria.destroy(); Util.exitFail(); } OConsole.oprint("Success - Displaying Usages"); usage_table.viewTable(); usage_table.destroy(); selection_criteria.destroy(); Util.exitSucceed(); } }

### `addFacility`

```java
public static OLF_RETURN_CODE addFacility(int exp_defn_id, java.lang.String facility_name, int is_authorized) throws OException
```

Adds a new facility with the name for a Risk exposure definition. The facility name must be unique within that exposure definition. When successfully created, the facility will have a status corresponding to value of is_authorized parameter i.e. 1=Authorized, and Auth Pending for any other value. Please use addFacilityCriteriaValue() API to add one or more lines to this new facility before using the facility further in the appplication. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- exp_defn_id - ID of the Risk exposure definition the new facility will be added to
- facility_name - Name of the facility to be added
- is_authorized - Whether facility is created as Authorized or Auth Pending, 1=Authorized, Auth Pending for all other values

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException - OException will be thrown if there is an existing facility with the name or required security permissions are missing

**AvsFunction:** RISK_AddFacility

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id "); sb.append("FROM rsk_exposure_defn red "); sb.append("WHERE red.defn_name = 'TestDefinition' "); sb.append("AND red.defn_type = 0 "); // defn_type = 0 => Risk exposure definition String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); Risk.addFacility("NewTestFacility", exp_defn_id, 1); // 1 = is_authorized => facility will be Authorized in the definition OConsole.oprint("\nSuccessfully added facility value to exposure definition.\n"); // Typically a facility with no criteria (i.e. lines) added is not that useful and also not editable from GUI. // Therefore, here we should add filter criteria using addFacilityCriteria() API int internal_bu_id = 20001; // this is an example BU Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_INT_BUNIT, internal_bu_id); int legal_entity_id = 20001; // this is an example LE Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY, legal_entity_id); } catch (OException oe) { OConsole.oprint("\nFailed to add facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacility() script\n"); } }

### `deleteFacility`

```java
public static OLF_RETURN_CODE deleteFacility(int exp_defn_id, int facility_id) throws OException
```

Deletes a facility with the ID for a Risk exposure definition. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- exp_defn_id - ID of the Risk exposure definition the facility will be removed from
- facility_id - ID of the facility to be deleted

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException - OException will be thrown if there is no facility with the ID exists in the exposure definition

**AvsFunction:** RISK_DeleteFacility

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.deleteFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append(String.format("WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", "TestDefinition", "ExistingFacility")); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); Risk.deleteFacility(facility_id, exp_defn_id); OConsole.oprint("\nSuccessfully delete facility value from exposure definition.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete facility from definition.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.deleteFacility() script\n"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type, criteria_value; Table usage_table, selection_criteria; // Get usages for a given portfolio criteria_type = 11; // portfolio criteria_value = 20017; // portfolio of interest usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); selection_criteria.addCol( "criteria_type", COL_TYPE_ENUM.COL_INT); selection_criteria.addCol( "criteria_value", COL_TYPE_ENUM.COL_INT); selection_criteria.addRow(); selection_criteria.setInt( "criteria_type", 1, criteria_type); selection_criteria.setInt( "criteria_value", 1, criteria_value); Risk.retrieveCurrentUsages(usage_table, 20001, selection_criteria); usage_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop risk monitoring during eod processing Risk.stopMonitoring("MTM Exposure"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Resume risk monitoring after eod processing Risk.startMonitoring("MTM Exposure"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Risk.runBatchTask("RiskExposure"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend risk monitoring during deal import Risk.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume risk monitoring after deal import Risk.resumeMonitoring(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int retval, row; // Add a new temporary limit for 5 days t = Risk.createLimitTable(); row = t.addRow(); t.setInt( "exp_line_id", row, 21168); t.setInt( "limit_id", row, 31265); t.setInt( "limit_type", row, 1); t.setDouble( "limit", row, 7000000); t.setDateTimeByParts( "start_date", row, 0, 0); t.setDateTimeByParts( "end_date", row, OCalendar.today() + 5, 0); t.setString( "description", row, ""); t.setInt( "status", row, 1); t.setDateTimeByParts( "next_review_date", row, OCalendar.today() + 5, 0); t.setInt( "limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); retval = Risk.setLimits(t); OConsole.oprint("retval = " + retval + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int row, retval; // Add a new temporary limit for 5 days t = Risk.createLimitTable(); row = t.addRow(); t.setInt( "exp_line_id", row, 21168); t.setInt( "limit_id", row, 31265); t.setInt( "limit_type", row, 1); t.setDouble( "limit", row, 7000000); t.setDateTimeByParts( "start_date", row, 0, 0); t.setDateTimeByParts( "end_date", row, OCalendar.today() + 5, 0); t.setString( "description", row, ""); t.setInt( "status", row, 1); t.setDateTimeByParts( "next_review_date", row, OCalendar.today() + 5, 0); t.setInt( "limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); retval = Risk.setLimits(t); OConsole.oprint("retval = " + retval + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table monitorStatusInfo = Risk.retrieveOnlineStatus(); monitorStatusInfo.viewTable(); monitorStatusInfo.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table expLineList, newLimitDetails; expLineList = Table.tableNew(); expLineList.addCol( "exp_line_id", COL_TYPE_ENUM.COL_INT); expLineList.setInt( 1, expLineList.addRow(), 62334); expLineList.setInt( 1, expLineList.addRow(), 62335); newLimitDetails = Risk.createLimitTable(); try { Risk.populateLimitTable(newLimitDetails, expLineList); } catch(OException oerr) { OConsole.oprint("\npopulateLimitTable error: " + oerr.getMessage() + "\n"); newLimitDetails.destroy(); Util.exitFail(); } finally { expLineList.destroy(); } if (newLimitDetails.getNumRows() < 1) { OConsole.oprint("\nError: Less than 1 row in the table\n"); newLimitDetails.destroy(); Util.exitFail(); } newLimitDetails.setDouble("limit", 1, 21.0); newLimitDetails.setDouble("limit", 2, 22.0); // Fill Limit Info Cols newLimitDetails.setInt("IntType", 1, 21); newLimitDetails.setDouble("DoubleType", 1, 21.0); newLimitDetails.setInt("IntType", 2, 22); newLimitDetails.setDouble("DoubleType", 2, 22.0); // Set new Limits Risk.setLimits(newLimitDetails); newLimitDetails.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table risk_check_results; int tran_num; tran_num = 29999; tran = Transaction.retrieve(tran_num); //Retrieve Credit Information based on Transaction 29999 risk_check_results = Risk.tranQuickRiskCheck(tran); risk_check_results.viewTable(); tran.destroy(); risk_check_results.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isDealCheckRunning() != 0){ OConsole.oprint("Credit Check running while booking a deal."); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Risk.isBatchRunning() != 0){ OConsole.oprint("Credit Batch is running."); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isUpdateScriptRunning() != 0){ OConsole.oprint("Credit Update script is running."); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exp_def, fac_def, parties, inquiry_table; // View all credit lines for a given exposure definition, id=20534 exp_def = Table.tableNew(); exp_def.addCol("exp_defn_id", COL_TYPE_ENUM.COL_INT); exp_def.addRow(); exp_def.setInt(1, 1, 20519); fac_def = Table.tableNew(); fac_def.addCol("facility_id", COL_TYPE_ENUM.COL_INT); parties = Table.tableNew(); parties.addCol("party_id", COL_TYPE_ENUM.COL_INT); inquiry_table = Credit.createInquiryTable(exp_def, fac_def, parties); inquiry_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Risk.getLimit(exp_defn_id, exp_line_id); usage_adj = Risk.getLimit(exp_defn_id, exp_line_id); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Risk.getLimit(exp_defn_id, exp_line_id); usage_adj = Risk.getLimit(exp_defn_id, exp_line_id, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_USAGE.toInt()); } }
```

```java
import com.olf.openjvs.*; public class CriteriaCheckSampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table linesHit = null; try { tran = Transaction.retrieve(12345); linesHit = Table.tableNew(); int retval = Risk.tranRiskCriteriaCheck(tran, linesHit); if (retval == 1) linesHit.viewTable(); else OConsole.oprint("\nNo lines were hit.\n"); } catch (OException oe) { OConsole.oprint("\nERROR: Criteria Check Failed.\n"); OConsole.oprint(oe.getMessage()); } finally { tran.destroy(); linesHit.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); double unsecured_limit = 150.0; Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; double unsecured_limit = 150.0; Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 1", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Risk; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.RISK_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Risk.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetriveCurrentUsage implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type; int criteria_value; int retcode = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); Table usage_table; Table selection_criteria; OConsole.oprint("\n\n\n----------Hello from RetriveCurrentUsage ! ------------\n"); usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); try { // Risk retcode = Risk.retrieveUsages(usage_table, 20464, selection_criteria); } catch (OException e) { switch (e.getOlfReturnCode()) { case OLF_RETURN_RETRYABLE_ERROR: OConsole.oprint("An exception occurred. OLF_RETURN_RETRYABLE_FAILURE, Batch is Running Try Later." + e.getLocalizedMessage() + "\n"); break; default: OConsole.oprint("An exception occurred. <" + e.getRetcode() + "> " + e.getLocalizedMessage() + "\n"); break; } usage_table.destroy(); selection_criteria.destroy(); Util.exitFail(); } OConsole.oprint("Success - Displaying Usages"); usage_table.viewTable(); usage_table.destroy(); selection_criteria.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.addFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id "); sb.append("FROM rsk_exposure_defn red "); sb.append("WHERE red.defn_name = 'TestDefinition' "); sb.append("AND red.defn_type = 0 "); // defn_type = 0 => Risk exposure definition String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); Risk.addFacility("NewTestFacility", exp_defn_id, 1); // 1 = is_authorized => facility will be Authorized in the definition OConsole.oprint("\nSuccessfully added facility value to exposure definition.\n"); // Typically a facility with no criteria (i.e. lines) added is not that useful and also not editable from GUI. // Therefore, here we should add filter criteria using addFacilityCriteria() API int internal_bu_id = 20001; // this is an example BU Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_INT_BUNIT, internal_bu_id); int legal_entity_id = 20001; // this is an example LE Risk.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY, legal_entity_id); } catch (OException oe) { OConsole.oprint("\nFailed to add facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.addFacility() script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Risk.deleteFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append(String.format("WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", "TestDefinition", "ExistingFacility")); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); Risk.deleteFacility(facility_id, exp_defn_id); OConsole.oprint("\nSuccessfully delete facility value from exposure definition.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete facility from definition.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Risk.deleteFacility() script\n"); } }
```

## Provenance

Embedded pages: `Risk.html`, `Risk_1.html`
