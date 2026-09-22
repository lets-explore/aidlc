# Credit

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Credit extends java.lang.Object`

This class contains methods for interfacing with the Credit modules in Endur/Findur.

## Constructors

### `Credit`

```java
public Credit()
```

No description documented.

## Methods

### `retrieveCurrentUsages`

```java
public static int retrieveCurrentUsages( Table usage_table, int requested_exp_defn_id, Table selection_criteria) throws OException
```

This function has been replaced with the functions CREDIT_RetrieveUsages() and RISK_RetrieveUsages(). Retrieve the current deal exposure information and credit line usage information from the credit engine for a given exposure definition and optional selection criteria. This function replaces the function Retrieve_Current_Credit_Risk_Usages(). Security Privilege 3110 is required. Credit usages and deal exposures can also be obtained in the Credit Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- usage_table - new, empty table used to hold return data.
- requested_exp_defn_id - the exposure definition id
- selection_criteria - Optional Argument. Pass in an empty table or a table used to select a subset of the credit lines (ex. for only a single portfolio). selection_criteria is a 2 column table containing "criteria_type" (COL_TYPE_ENUM.COL_INT) and criteria_value (COL_TYPE_ENUM.COL_INT). SHM_USR_TABLES_ENUM.RSK_VALUE_TYPES reference table contains valid criteria types.

**Throws**
- OException

**AvsFunction:** CREDIT_RetrieveCurrentUsages

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type; int criteria_value; Table usage_table; Table selection_criteria; // Get usages for a given portfolio criteria_type = 11; // portfolio criteria_value = 20017; // portfolio of interest usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); selection_criteria.addCol("criteria_type", COL_TYPE_ENUM.COL_INT); selection_criteria.addCol("criteria_value", COL_TYPE_ENUM.COL_INT); selection_criteria.addRow(); selection_criteria.setInt("criteria_type", 1, criteria_type); selection_criteria.setInt("criteria_value", 1, criteria_value); Credit.retrieveCurrentUsages(usage_table, 20001, selection_criteria); usage_table.viewTable(); } }

### `startMonitoring`

```java
public static int startMonitoring(java.lang.String exposure_definition_name) throws OException
```

This function starts monitoring the given exposure definition. This function would typically be used to restart monitoring a credit definition that may have been stopped (with stopMonitoring ()) during end-of-day processing. Security Privilege 3130 is required. Monitoring can be started from the Credit Manager browser or menu item. This function behaves differently, depending on whether it is pre- or post-V60. Versions V53R2 and below: This function RESTARTs monitoring: 1. STOP the exposure definition currently monitored 2. START monitoring the exposure definition Versions V60 and above: There is no restart; monitoring is continuous. As such, it will not stop monitoring an already monitored exposure definition. To explicitly restart monitoring of an exposure definition, stopMonitoring and startMonitoring should be used. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name - the name of the exposure definition to start monitoring.

**Throws**
- OException

**AvsFunction:** CREDIT_StartMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop credit monitoring during eod processing Credit.stopMonitoring("MTM Exposure"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Resume credit monitoring after eod processing Credit.startMonitoring("MTM Exposure"); } }

### `stopMonitoring`

```java
public static int stopMonitoring(java.lang.String exposure_definition_name) throws OException
```

This function stops monitoring the given exposure definition. This function would typically be used to stop monitoring a definition during end-of-day processing, as monitoring services may hinder performance. Security Privilege 3130 is required. Monitoring can be stopped from the Credit Manager browser or menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name - the name of the exposure definition to stop monitoring.

**Throws**
- OException

**AvsFunction:** CREDIT_StopMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop credit monitoring during eod processing Credit.stopMonitoring("MTM Exposure"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Resume credit monitoring after eod processing Credit.startMonitoring("MTM Exposure"); } }

### `runBatchTask`

```java
public static int runBatchTask(java.lang.String exposure_definition_name) throws OException
```

This function will restart the batch task on the Credit Engine server for the given exposure definition. The batch task is started while the exposure definition stays online. This function could be used in a script job defined in a services manager workflow to schedule the rebatching of credit definitions. Prerequisites: This function will only restart a definition that is online. It will not start monitoring the definition if it is offline. Security: Security privilege 3130 is required. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name - the name of the online exposure definition.

**Throws**
- OException

**AvsFunction:** CREDIT_RunBatchTask

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String exposureDef = "Testing Definition"; //Purpose: Restart a exposure definition in credit manager and start its' batch task OConsole.oprint("\nSTART of Credit.runBatchTask"); try { Credit.runBatchTask(exposureDef); } catch(OException oerr) { OConsole.oprint("\nUnsuccessful in attempt to start batch task " + oerr.getMessage()); OConsole.oprint("\nEND of Credit.runBatchTask\n"); Util.exitFail(); return; } Console.oprint("\nSuccessfully started batch task"); OConsole.oprint("\nEND of Credit.runBatchTask\n"); Util.exitSucceed(); } }

### `suspendMonitoring`

```java
public static int suspendMonitoring() throws OException
```

This function temporarily suspends all credit monitoring for the current script execution. Monitoring will be resumed when either resumeMonitoring () is called or the script terminates. This function would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. Security Privilege 3140 is required. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_SuspendMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend credit monitoring during deal import Credit.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume credit monitoring after deal import Credit.resumeMonitoring(); } }

### `resumeMonitoring`

```java
public static void resumeMonitoring() throws OException
```

This function resumes all credit monitoring for the current script execution. Monitoring may have been suspended with the suspendMonitoring () call, which would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. If monitoring is suspended throughout the execution of the script, then this call is optional, as the monitoring will automatically be resumed upon the execution of the next script. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_ResumeMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend credit monitoring during deal import Credit.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume credit monitoring after deal import Credit.resumeMonitoring(); } }

### `createLimitTable`

```java
public static Table createLimitTable() throws OException
```

This function creates a table that is used as an argument to the setLimits function. Credit limits can also be set in the Credit Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_CreateLimitTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row; Table t; // Add a new temporary limit for 5 days t = Credit.createLimitTable(); row = t.addRow(); t.setInt("exp_line_id", row, 21168); t.setInt("limit_id", row, 31265); t.setInt("limit_type", row, 1); t.setInt("limit_action", row, 1); t.setDouble("limit", row, 7000000); t.setDateTimeByParts("start_date", row, 0, 0); t.setDateTimeByParts("end_date", row, OCalendar.today() + 5, 0); t.setString("description", row, ""); t.setInt("status", row, 1); t.setDateTimeByParts("next_review_date", row, OCalendar.today() + 5, 0); t.setInt("user_limit_type_id", row, 20002); t.setInt("limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); Credit.setLimits(t); } }

### `setLimits`

```java
public static int setLimits( Table limit_table) throws OException
```

This function allows any attribute of a limit (i.e.. limit amount, limit type, start date, end date, etc). to be set on an existing limit on an existing credit line. New limits can also be added to existing credit lines. Credit limits can also be set in the Credit Manager -> Limit Detail screen. ASSOCIATED_GUI_PROCESS: Credit Manager -> Limit Detail screen MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security Privilege 3120 is required.

**Parameters**
- limit_table - created by createLimitTable (). Each row in the table represents the limit details to be set by setLimits . If the limit_id column is zero, the row represents a new limit. The exp_line_id column must represent an existing credit line. The table containing the credit/risk limits to be loaded. Limit Table Structure: t = tableNew ("limit_details"); addCol (t, "exp_line_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_id", COL_TYPE_ENUM.COL_INT); addCol (t, "limit_type", COL_TYPE_ENUM.COL_INT); addCol (t, "limit", COL_TYPE_ENUM.COL_DOUBLE); addCol (t, "start_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "end_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "description", COL_TYPE_ENUM.COL_STRING); addCol (t, "status", COL_TYPE_ENUM.COL_INT); addCol (t, "next_review_date", COL_TYPE_ENUM.COL_DATE_TIME); addCol (t, "user_limit_type_id", COL_TYPE_ENUM.COL_INT); V60R1 and up *

**Throws**
- OException

**AvsFunction:** CREDIT_SetLimits

**Example:** int row; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row, retval; Table t; // Add a new temporary limit for 5 days t = Credit.createLimitTable(); row = t.addRow(); t.setInt("exp_line_id", row, 21168); t.setInt("limit_id", row, 31265); t.setInt("limit_type", row, 1); t.setDouble("limit", row, 7000000); t.setDateTimeByParts("start_date", row, 0, 0); t.setDateTimeByParts("end_date", row, OCalendar.today() + 5, 0); t.setString("description", row, ""); t.setInt("status", row, 1); t.setDateTimeByParts("next_review_date", row, OCalendar.today() + 5, 0); t.setInt("user_limit_type_id", row, 20002); // V60R1 and up t.setInt("limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); retval = Credit.setLimits(t); OConsole.oprint("retval = " + retval + "\n"); } }

### `retrieveOnlineStatus`

```java
public static Table retrieveOnlineStatus() throws OException
```

Retrieves online (monitoring) status for credit exposure definitions by sending a request to credit engine. Prerequisites: Credit Engine should be running. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_RetrieveOnlineStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table monitorStatusInfo = Credit.retrieveOnlineStatus(); monitorStatusInfo.viewTable(); monitorStatusInfo.destroy(); } }

### `populateLimitTable`

```java
public static int populateLimitTable( Table limit_table, Table exp_line_list) throws OException
```

This function that will populate a limit table created by createLimitTable () given a list of exposure line ids. Use this function to populate the script table with existing limit information from the database. This will include Limit Info columns if applicable. Only fields requiring change need to be modified before setLimits () is called to set modified limit fields. Prerequisites: createLimitTable () must be called to create the table template (empty table) before calling this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- limit_table - empty table created by createLimitTable ()
- exp_line_list - one column table populated with exp_line_ids

**Throws**
- OException

**AvsFunction:** CREDIT_PopulateLimitTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table expLineList; Table newLimitDetails; expLineList = Table.tableNew(); expLineList.addCol( "exp_line_id", COL_TYPE_ENUM.COL_INT); expLineList.setInt( 1, expLineList.addRow(), 62334); expLineList.setInt( 1, expLineList.addRow(), 62335); newLimitDetails = Credit.createLimitTable(); try { Credit.populateLimitTable(newLimitDetails, expLineList); } catch(OException oerr) { OConsole.oprint("\npopulateLimitTable error: " + oerr.getMessage() + "\n"); newLimitDetails.destroy(); Util.exitFail(); } finally { expLineList.destroy(); } if (newLimitDetails.getNumRows() < 1) { OConsole.oprint("\nError: Less than 1 row in the table\n"); newLimitDetails.destroy(); Util.exitFail(); } newLimitDetails.setDouble( "limit", 1, 21.0); newLimitDetails.setDouble( "limit", 2, 22.0); // Fill Limit Info Cols newLimitDetails.setInt( "IntType", 1, 21); newLimitDetails.setDouble( "DoubleType", 1, 21.0); newLimitDetails.setInt( "IntType", 2, 22); newLimitDetails.setDouble( "DoubleType", 2, 22.0); // // Set new Limits // Credit.setLimits(newLimitDetails); newLimitDetails.destroy(); } }

### `tranQuickCreditCheck`

```java
public static Table tranQuickCreditCheck( Transaction tran) throws OException
```

Performs a quick credit check on the specified transaction in memory. This function is similar to using the Credit -> Quick Credit Check option from a transaction processing window. The function returns a table with the results of the check. Either the errmsg or the result table may be populated in the returned table, but not both. A retval of 1 (success) does not always indicate that a result table follows. For example, the transaction may be filtered which is not an error, but a result table will not be generated. Quick credit checks can also be performed from every deal entry screen in the system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - A pointer to the transaction in memory for which a quick credit check will be performed.

**Throws**
- OException

**AvsFunction:** TRAN_QuickCreditCheck

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table credit_check_results; int tran_num; tran_num = 29999; tran = Transaction.retrieve(tran_num); //Retrieve Credit Information based on Transaction 29999 credit_check_results = Credit.tranQuickCreditCheck(tran); credit_check_results.viewTable(); tran.destroy(); credit_check_results.destroy(); } }

### `isPreCheckRunning`

```java
public static int isPreCheckRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. This function should only be used in a credit script (batch script, deal script, or update script). MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_IsPreCheckRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isPreCheckRunning() != 0){ OConsole.oprint("Pre-Credit Check running.\n"); } } }

### `isDealCheckRunning`

```java
public static int isDealCheckRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. Context: This function should only be used in a credit script (batch script, deal script, or update script). MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_IsDealCheckRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isDealCheckRunning() != 0){ OConsole.oprint("Credit Check running while booking a deal.\n"); } } }

### `isBatchRunning`

```java
public static int isBatchRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. Context: This function should only be used in a credit script (batch script, deal script, or update script). MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_IsBatchRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isBatchRunning() != 0){ OConsole.oprint("Credit Batch is running.\n"); } } }

### `isUpdateScriptRunning`

```java
public static int isUpdateScriptRunning() throws OException
```

This function is used to determine the context in which a credit script is running. It can be used in a credit deal script, batch script or update script. Context: This function should only be used in a credit script (batch script, deal script, or update script). MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_IsUpdateScriptRunning

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isUpdateScriptRunning() != 0){ OConsole.oprint("Credit Update script is running.\n"); } } }

### `mapInternalToExternalIds`

```java
public static int mapInternalToExternalIds( Table creditRiskObject) throws OException
```

Function Not Supported. This is an Openlink internal function and should not be used by scripters. Maps internal credit Ids to external Ids. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRiskObject - specifies the credit risk object

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** CREDIT_MapInternalToExternalIds

**Example:** For internal use only.

### `mapExternalToInternalIds`

```java
public static int mapExternalToInternalIds( Table creditRiskObject) throws OException
```

Function Not Supported. This is an Openlink internal function and should not be used by scripters. Maps external credit Ids to internal Ids. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRiskObject - TablePtr

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** CREDIT_MapExternalToInternalIds

**Example:** For internal use only.

### `createInquiryTable`

```java
public static Table createInquiryTable( Table exposure_defs_selected, Table facilities_selected, Table parties_selected) throws OException
```

Creates a credit inquiry table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_defs_selected - A table containing the exposure definitions to retrieve the credit information for. This should be a single column table with a type olf COL_TYPE_ENUM.COL_INT
- facilities_selected - selected facilities
- parties_selected - selected parties

**Throws**
- OException

**AvsFunction:** CREDIT_CreateInquiryTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exp_sel, fac_sel, parties_sel, creditInquiry; String what, from, where; OConsole.oprint("\nStart of Credit.createInquiryTable script"); exp_sel = Table.tableNew(); what = "exp_defn_id"; from = "rsk_exposure_defn"; where = "exp_defn_id = 20019"; DBaseTable.loadFromDbWithSQL(exp_sel, what, from , where); //exp_sel.viewTable(); fac_sel = Table.tableNew(); what = "facility_id"; from = "rsk_facility"; where = "exp_defn_id =20019"; DBaseTable.loadFromDbWithSQL(fac_sel, what, from , where); //fac_sel.viewTable(); parties_sel = Table.tableNew(); what = "party_id"; from = "party"; where = "party_id = 20010"; DBaseTable.loadFromDbWithSQL(parties_sel, what, from , where); //parties_sel.viewTable(); creditInquiry = Credit.createInquiryTable(exp_sel, fac_sel, parties_sel); creditInquiry.viewTable(); creditInquiry.destroy(); OConsole.oprint("\nEND of Credit.createInquiryTable script\n"); } }

### `getLimit`

```java
public static double getLimit(int exp_defn_id, int exp_line_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exp_defn_id -
- exp_line_id -

**Throws**
- OException

**AvsFunction:** CREDIT_GetLimit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Credit.getLimit(exp_defn_id, exp_line_id); usage_adj = Credit.getLimit(exp_defn_id, exp_line_id, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_USAGE.toInt()); } }

### `getLimit`

```java
public static double getLimit(int exp_defn_id, int exp_line_id, int limit_action) throws OException
```

Returns the sum of all the credit manager limits for the specified exposure definition (exp_defn_id), exposure line (exp_line_id) with the specified limit action. ASSOCIATED_GUI_PROCESS: Credit Manager monitor panel MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security privilege 3110 (View Credit Definitions) is required.

**Parameters**
- exp_defn_id - The credit exposure definition id
- exp_line_id - The credit exposure line id
- limit_action - Optional limit action type; defaults to RSK_LIMIT_ACTION_ADJUST_LIMIT.

**Throws**
- OException

**AvsFunction:** CREDIT_GetLimit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Credit.getLimit(exp_defn_id, exp_line_id); usage_adj = Credit.getLimit(exp_defn_id, exp_line_id, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_USAGE.toInt()); } }

### `tranCreditCriteriaCheck`

```java
public static int tranCreditCriteriaCheck( Transaction tran, Table lines_hit) throws OException
```

Performs credit exposure definition criteria check on the specified transaction. This method can be used in any script even though the typical use case would be within an Operation Services pre-process script where based on the credit lines hit (affected) the deal can be blocked before a Credit engine is asked to evaluate the transaction. To retrieve a transaction to pass in as an argument to this method, Transaction.retrieve() should be used when the method is used generically while OpService.retrieveTran() should be used within Operation Services pre-process script. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - A transaction for which a criteria check will be performed.
- lines_hit - An empty table (as a result of Table.tableNew()) to be populated with credit exposure lines that would be affected by the transaction. The table will contain the following columns: ExposureDefinitionId - exposure definition id (int) FacilityId - facility id (int) ExpLineId - exposure line id (int) DefaultFacility - default facility flag (int, 1 or 0)

**Returns:** 1 - One or more lines are hit from at least one of the exposure definitions. 2 - No line, deal was filtered based on exposure defintion Criteria Filter from at least one of the exposure definitions. 0 - No line, deal was not filtered based on exposure definition Criteria Filter and does not hit any lines for any exposure definitions.

**Throws**
- OException

**AvsFunction:** CREDIT_CriteriaCheck

**Example:** import com.olf.openjvs.*; public class CriteriaCheckSampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table linesHit = null; try { tran = Transaction.retrieve(12345); linesHit = Table.tableNew(); int retval = Credit.tranCreditCriteriaCheck(tran, linesHit); if (retval == 1) linesHit.viewTable(); else OConsole.oprint("\nNo lines were hit.\n"); } catch (OException oe) { OConsole.oprint("\nERROR: Criteria Check Failed.\n"); OConsole.oprint(oe.getMessage()); } finally { tran.destroy(); linesHit.destroy(); } } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, int criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) ID of new external legal entity or business unit.
- unsecured_limit - Unsecured limit to set on the exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); double unsecured_limit = 150.0; Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, int criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) ID of new external legal entity or business unit.
- unsecured_limit - Unsecured limit to set on the exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueForAllCriteriaTypes

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, int criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) ID of new external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueDefault

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, int criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) ID of new external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueDefaultForAllCriteriaTypes

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, java.lang.String criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) Name of new external legal entity or business unit.
- unsecured_limit - Unsecured limit to set on the exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; double unsecured_limit = 150; Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, java.lang.String criteria_value, double unsecured_limit) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a specified value (* for non-expanding criteria, specified unsecured limit will totally replace the unsecured limit on these pre-existing exposure lines while for expanding criteria, specified unsecured limit will only be applied to newly built exposure lines). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) Name of new external legal entity or business unit.
- unsecured_limit - Unsecured limit to set on the exposure lines.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueForAllCriteriaTypesN

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, RSK_VALUE_TYPE_ENUM criteria_type, java.lang.String criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility.
- criteria_value - Value of the criteria to add. ex) Name of new external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueDefaultN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }

### `addFacilityCriteriaValue`

```java
public static int addFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, java.lang.String criteria_value) throws OException
```

Adds a criteria value to selected facility criteria of a Credit exposure definition. Adding a criteria value will build new exposure lines if criteria type is expanding and modify existing exposure lines if criteria type is non-expanding. Unsecured limit on these affected exposure lines will be set with a default value (zero for expanding criteria type, unchanged for non-expanding criteria type). Effective immediately, traders will be able to book deals that meet the criteria of these exposure lines. This method will typically be used within a Party Operation Services post-process script to dynamically monitor and control counterparty credit risk against a new party group. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to add. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to add. ex) Name of new external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_AddFacilityCriteriaValueDefaultForAllCriteriaTypesN

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }

### `deleteFacilityCriteriaValue`

```java
public static int deleteFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, int criteria_value) throws OException
```

Deletes a criteria value from selected facility criteria of a Credit exposure definition. Deleting a criteria value will delete exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Exposure definition must be offline. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to delete. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to delete. ex) ID of external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_DeleteFacilityCriteriaValue

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }

### `deleteFacilityCriteriaValue`

```java
public static int deleteFacilityCriteriaValue(int exp_defn_id, int facility_id, int criteria_type, java.lang.String criteria_value) throws OException
```

Deletes a criteria value from selected facility criteria of a Credit exposure definition. Deleting a criteria value will delete exposure lines if criteria type is expanding and modify pre-existing exposure lines if criteria type is non-expanding. Exposure definition must be offline. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 3100 - Credit Setup is required. The user should also belong to security group of both Credit exposure definition and facility.

**Parameters**
- exp_defn_id - ID of a Credit exposure definition a facility being modified belong to.
- facility_id - ID of a facility being modified.
- criteria_type - Type of the facility criteria to delete. This should be one of the selected criteria types of the facility. Standard criteria type integer value can be obtained using a toInt() method (i.e. RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY.toInt() for External LE). Dynamic criteria type (Trade Info, Party Info, etc.) integer value can be obtained using rsk_criteria_types table as shown in the example below.
- criteria_value - Value of the criteria to delete. ex) Name of external legal entity or business unit.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws OException on failure.

**Throws**
- OException

**AvsFunction:** CREDIT_DeleteFacilityCriteriaValueN

**Example:** package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }

### `retrieveUsages`

```java
public static int retrieveUsages( Table usage_table, int requested_exp_defn_id, Table selection_criteria) throws OException
```

Retrieve the current deal exposure information and credit line usage information from the credit engine for a given exposure definition and optional selection criteria. Security Privilege 3110 is required. Credit usages and deal exposures can also be obtained in the Credit Manager. This function is the preferred function to use over CREDIT_RetrieveCurrentUsages() and Retrieve_Current_Credit_Risk_Usages(). The new function CREDIT_RetrieveUsages() provides batch processing statuses from the credit engine. The batch processing status is placed in a column in the returned user_table. The column is called "batch_status" and will be set to one of the following: CREDIT_RISK_BATCH_STATUS_IN_PROGRESS - The batch is in progress (running for the first time) CREDIT_RISK_BATCH_STATUS_COMPLETED - Batch Completed or repeating or CREDIT/RISK_RunBatch() CREDIT_RISK_BATCH_STATUS_INITIALIZED - Failure during initializing CREDIT_RISK_BATCH_STATUS_FAILED - The batch failed CREDIT_RISK_BATCH_STATUS_DEFINITION_NOT_ONLINE - Queried Definition ID is not online CREDIT_RISK_BATCH_STATUS_NO_LINES_AFFECTED - No match for criteria specified MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- usage_table - new, empty table used to hold return data
- requested_exp_defn_id - the exposure definition id
- selection_criteria - Optional Argument. Pass in an empty table or a table used to select a subset of the credit lines (ex. for only a single portfolio). selection_criteria is a 2 column table containing "criteria_type" (COL_TYPE_ENUM.COL_INT) and criteria_value (COL_TYPE_ENUM.COL_INT). SHM_USR_TABLES_ENUM.RSK_VALUE_TYPES reference table contains valid criteria types.

**Returns:** The method returns: OLF_RETURN_SUCCEED on success. The methods throws an OException if it fails.

**Throws**
- OException

**AvsFunction:** CREDIT_RetrieveUsages

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetriveCurrentUsage implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type; int criteria_value; int retcode = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); Table usage_table; Table selection_criteria; OConsole.oprint("\n\n\n----------Hello from RetriveCurrentUsage ! ------------\n"); // Get usages for a given portfolio criteria_type = 4; // LE - from rsk_criteria_table criteria_value = 20041; // LE usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); selection_criteria.addCol("criteria_type", COL_TYPE_ENUM.COL_INT); selection_criteria.addCol("criteria_value", COL_TYPE_ENUM.COL_INT); selection_criteria.addRow(); selection_criteria.setInt("criteria_type", 1, criteria_type); selection_criteria.setInt("criteria_value", 1, criteria_value); try { // credit retcode = Credit.retrieveUsages(usage_table, 20498, selection_criteria); } catch (OException e) { switch (e.getOlfReturnCode()) { case OLF_RETURN_RETRYABLE_ERROR: OConsole.oprint("An exception occurred. OLF_RETURN_RETRYABLE_FAILURE, Batch is Running Try Later." + e.getLocalizedMessage() + "\n"); break; default: OConsole.oprint("An exception occurred. <" + e.getRetcode() + "> " + e.getLocalizedMessage() + "\n"); break; } usage_table.destroy(); selection_criteria.destroy(); Util.exitFail(); } OConsole.oprint("Success - Displaying Usages"); usage_table.viewTable(); usage_table.destroy(); selection_criteria.destroy(); Util.exitSucceed(); } }

### `addFacility`

```java
public static OLF_RETURN_CODE addFacility(int exp_defn_id, java.lang.String facility_name, int is_authorized) throws OException
```

Adds a new facility with the name for a Credit exposure definition. The facility name must be unique within that exposure definition. When successfully created, the facility will have a status corresponding to value of is_authorized parameter i.e. 1=Authorized, and Auth Pending for any other value. Please use addFacilityCriteriaValue() API to add one or more lines to this new facility before using the facility further in the appplication. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- exp_defn_id - ID of the Credit exposure definition the new facility will be added to
- facility_name - Name of the facility to be added
- is_authorized - Status of the facility to be created, 1=Authorized, Auth Pending for all other values

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException - OException will be thrown if there is an existing facility with the name or required security permissions are missing or the exposure definition is online.

**AvsFunction:** CREDIT_AddFacility

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id "); sb.append("FROM rsk_exposure_defn red "); sb.append("WHERE red.defn_name = 'TestDefinition' "); sb.append("AND red.defn_type = 1"); // defn_type = 1 => Credit exposure definition String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); String facility_name = "NewTestFacility"; Credit.addFacility(facility_name, exp_defn_id, 1); // 1 = is_authorized => facility will be Authorized in the definition int facility_id = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_FACILITY_TABLE, facility_name); OConsole.oprint("\nSuccessfully added facility value to exposure definition.\n"); // Typically a facility with no criteria (i.e. lines) added is not that useful and also not editable from GUI. // Therefore, here we should add filter criteria using addFacilityCriteria() API int internal_bu_id = 20001; // this is an example BU Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_INT_BUNIT, internal_bu_id); int legal_entity_id = 20001; // this is an example LE Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY, legal_entity_id); } catch (OException oe) { OConsole.oprint("\nFailed to add facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacility() script\n"); } }

### `deleteFacility`

```java
public static OLF_RETURN_CODE deleteFacility(int exp_defn_id, int facility_id) throws OException
```

Deletes a facility with the ID for a Credit exposure definition. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- exp_defn_id - ID of the Risk exposure definition the facility will be removed from
- facility_id - ID of the facility to be deleted

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException - OException will be thrown if there is no facility with the ID exists in the exposure definition or if security permissions are missing

**AvsFunction:** CREDIT_DeleteFacility

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.deleteFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append(String.format("WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", "TestDefinition", "ExistingFacility")); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); Risk.deleteFacility(facility_id, exp_defn_id); OConsole.oprint("\nSuccessfully delete facility value from exposure definition.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete facility from definition.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.deleteFacility() script\n"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type; int criteria_value; Table usage_table; Table selection_criteria; // Get usages for a given portfolio criteria_type = 11; // portfolio criteria_value = 20017; // portfolio of interest usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); selection_criteria.addCol("criteria_type", COL_TYPE_ENUM.COL_INT); selection_criteria.addCol("criteria_value", COL_TYPE_ENUM.COL_INT); selection_criteria.addRow(); selection_criteria.setInt("criteria_type", 1, criteria_type); selection_criteria.setInt("criteria_value", 1, criteria_value); Credit.retrieveCurrentUsages(usage_table, 20001, selection_criteria); usage_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop credit monitoring during eod processing Credit.stopMonitoring("MTM Exposure"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Resume credit monitoring after eod processing Credit.startMonitoring("MTM Exposure"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String exposureDef = "Testing Definition"; //Purpose: Restart a exposure definition in credit manager and start its' batch task OConsole.oprint("\nSTART of Credit.runBatchTask"); try { Credit.runBatchTask(exposureDef); } catch(OException oerr) { OConsole.oprint("\nUnsuccessful in attempt to start batch task " + oerr.getMessage()); OConsole.oprint("\nEND of Credit.runBatchTask\n"); Util.exitFail(); return; } Console.oprint("\nSuccessfully started batch task"); OConsole.oprint("\nEND of Credit.runBatchTask\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend credit monitoring during deal import Credit.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume credit monitoring after deal import Credit.resumeMonitoring(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row; Table t; // Add a new temporary limit for 5 days t = Credit.createLimitTable(); row = t.addRow(); t.setInt("exp_line_id", row, 21168); t.setInt("limit_id", row, 31265); t.setInt("limit_type", row, 1); t.setInt("limit_action", row, 1); t.setDouble("limit", row, 7000000); t.setDateTimeByParts("start_date", row, 0, 0); t.setDateTimeByParts("end_date", row, OCalendar.today() + 5, 0); t.setString("description", row, ""); t.setInt("status", row, 1); t.setDateTimeByParts("next_review_date", row, OCalendar.today() + 5, 0); t.setInt("user_limit_type_id", row, 20002); t.setInt("limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); Credit.setLimits(t); } }
```

```java
int row; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row, retval; Table t; // Add a new temporary limit for 5 days t = Credit.createLimitTable(); row = t.addRow(); t.setInt("exp_line_id", row, 21168); t.setInt("limit_id", row, 31265); t.setInt("limit_type", row, 1); t.setDouble("limit", row, 7000000); t.setDateTimeByParts("start_date", row, 0, 0); t.setDateTimeByParts("end_date", row, OCalendar.today() + 5, 0); t.setString("description", row, ""); t.setInt("status", row, 1); t.setDateTimeByParts("next_review_date", row, OCalendar.today() + 5, 0); t.setInt("user_limit_type_id", row, 20002); // V60R1 and up t.setInt("limit_action", row, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_LIMIT.toInt()); retval = Credit.setLimits(t); OConsole.oprint("retval = " + retval + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table monitorStatusInfo = Credit.retrieveOnlineStatus(); monitorStatusInfo.viewTable(); monitorStatusInfo.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table expLineList; Table newLimitDetails; expLineList = Table.tableNew(); expLineList.addCol( "exp_line_id", COL_TYPE_ENUM.COL_INT); expLineList.setInt( 1, expLineList.addRow(), 62334); expLineList.setInt( 1, expLineList.addRow(), 62335); newLimitDetails = Credit.createLimitTable(); try { Credit.populateLimitTable(newLimitDetails, expLineList); } catch(OException oerr) { OConsole.oprint("\npopulateLimitTable error: " + oerr.getMessage() + "\n"); newLimitDetails.destroy(); Util.exitFail(); } finally { expLineList.destroy(); } if (newLimitDetails.getNumRows() < 1) { OConsole.oprint("\nError: Less than 1 row in the table\n"); newLimitDetails.destroy(); Util.exitFail(); } newLimitDetails.setDouble( "limit", 1, 21.0); newLimitDetails.setDouble( "limit", 2, 22.0); // Fill Limit Info Cols newLimitDetails.setInt( "IntType", 1, 21); newLimitDetails.setDouble( "DoubleType", 1, 21.0); newLimitDetails.setInt( "IntType", 2, 22); newLimitDetails.setDouble( "DoubleType", 2, 22.0); // // Set new Limits // Credit.setLimits(newLimitDetails); newLimitDetails.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table credit_check_results; int tran_num; tran_num = 29999; tran = Transaction.retrieve(tran_num); //Retrieve Credit Information based on Transaction 29999 credit_check_results = Credit.tranQuickCreditCheck(tran); credit_check_results.viewTable(); tran.destroy(); credit_check_results.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isPreCheckRunning() != 0){ OConsole.oprint("Pre-Credit Check running.\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isDealCheckRunning() != 0){ OConsole.oprint("Credit Check running while booking a deal.\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isBatchRunning() != 0){ OConsole.oprint("Credit Batch is running.\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Risk.isUpdateScriptRunning() != 0){ OConsole.oprint("Credit Update script is running.\n"); } } }
```

```java
For internal use only.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exp_sel, fac_sel, parties_sel, creditInquiry; String what, from, where; OConsole.oprint("\nStart of Credit.createInquiryTable script"); exp_sel = Table.tableNew(); what = "exp_defn_id"; from = "rsk_exposure_defn"; where = "exp_defn_id = 20019"; DBaseTable.loadFromDbWithSQL(exp_sel, what, from , where); //exp_sel.viewTable(); fac_sel = Table.tableNew(); what = "facility_id"; from = "rsk_facility"; where = "exp_defn_id =20019"; DBaseTable.loadFromDbWithSQL(fac_sel, what, from , where); //fac_sel.viewTable(); parties_sel = Table.tableNew(); what = "party_id"; from = "party"; where = "party_id = 20010"; DBaseTable.loadFromDbWithSQL(parties_sel, what, from , where); //parties_sel.viewTable(); creditInquiry = Credit.createInquiryTable(exp_sel, fac_sel, parties_sel); creditInquiry.viewTable(); creditInquiry.destroy(); OConsole.oprint("\nEND of Credit.createInquiryTable script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int exp_defn_id, exp_line_id; double limit_adj, usage_adj; exp_defn_id = 20011; exp_line_id = 20650; limit_adj = Credit.getLimit(exp_defn_id, exp_line_id); usage_adj = Credit.getLimit(exp_defn_id, exp_line_id, RSK_LIMIT_ACTION_ENUM.RSK_LIMIT_ACTION_ADJUST_USAGE.toInt()); } }
```

```java
import com.olf.openjvs.*; public class CriteriaCheckSampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table linesHit = null; try { tran = Transaction.retrieve(12345); linesHit = Table.tableNew(); int retval = Credit.tranCreditCriteriaCheck(tran, linesHit); if (retval == 1) linesHit.viewTable(); else OConsole.oprint("\nNo lines were hit.\n"); } catch (OException oe) { OConsole.oprint("\nERROR: Criteria Check Failed.\n"); OConsole.oprint(oe.getMessage()); } finally { tran.destroy(); linesHit.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); double unsecured_limit = 150.0; Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; int criteria_value = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ABC CORP LE"); Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; double unsecured_limit = 150; Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value, unsecured_limit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; double unsecuredLimit = 2500000; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue, unsecuredLimit); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacilityCriteriaValue script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append("WHERE red.defn_name = 'TestDefinition' and rf.facility_number = 'TestFacility' and red.exp_defn_id = rf.exp_defn_id"); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); RSK_VALUE_TYPE_ENUM criteria_type = RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY; String criteria_value = "ABC CORP LE"; Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, criteria_type, criteria_value); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); ] finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AddFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of AddFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); Table valueTbl = Table.tableNew(); StringBuilder sb2 = new StringBuilder(); sb2.append("SELECT red.exp_defn_id, rf.facility_id "); sb2.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb2.append(String.format( "WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", exposureDefinitionName, facilityName)); String sql = sb2.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); DBaseTable.execISql(valueTbl, sql); int exposureDefinitionId = valueTbl.getInt("exp_defn_id", 1); int facilityId = valueTbl.getInt("facility_id", 1); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.addFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully added criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to add criteria value to facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to add dynamic facility criteria value"); } finally { valueTbl.dispose(); criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of AddFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon int criteriaValue = 10001; // criteria value for picklist entry in the Tran Info Field OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }
```

```java
package com.customer.test; import static com.olf.openjvs.fnd.UtilBase.exitFail; import com.olf.openjvs.Credit; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class DeleteFacilityCriteriaValueScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String exposureDefinitionName = "My Exposure Definition"; String facilityName = "My Exposure Definition Facility"; String criteriaType = "Tran Info: My Tran Info Field Name"; // two spaces after semi-colon String criteriaValue = "Value from Tran Info Field Picklist"; OConsole.oprint("\nStart of DeleteFacilityCriteriaValue script\n"); Table criteriaTypesTable = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append(String.format( "select criteria_name, criteria_type from rsk_criteria_types where criteria_name = '%s'", criteriaType)); String criteriaSql = sb.toString(); try { DBaseTable.execISql(criteriaTypesTable, criteriaSql); int exposureDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_EXPOSURE_TABLE, exposureDefinitionName); int facilityId = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_FACILITY_TABLE, facilityName); int criteriaTypeId = criteriaTypesTable.getInt("criteria_type", 1); Credit.deleteFacilityCriteriaValue(exposureDefinitionId, facilityId, criteriaTypeId, criteriaValue); OConsole.oprint("\nSuccessfully deleted criteria value to facility.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete criteria value for facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); exitFail("Failed to delete dynamic facility criteria value"); } finally { criteriaTypesTable.dispose(); } OConsole.oprint("\nEnd of DeleteFacilityCriteriaValue script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetriveCurrentUsage implements IScript { public void execute(IContainerContext context) throws OException { int criteria_type; int criteria_value; int retcode = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); Table usage_table; Table selection_criteria; OConsole.oprint("\n\n\n----------Hello from RetriveCurrentUsage ! ------------\n"); // Get usages for a given portfolio criteria_type = 4; // LE - from rsk_criteria_table criteria_value = 20041; // LE usage_table = Table.tableNew(); selection_criteria = Table.tableNew(); selection_criteria.addCol("criteria_type", COL_TYPE_ENUM.COL_INT); selection_criteria.addCol("criteria_value", COL_TYPE_ENUM.COL_INT); selection_criteria.addRow(); selection_criteria.setInt("criteria_type", 1, criteria_type); selection_criteria.setInt("criteria_value", 1, criteria_value); try { // credit retcode = Credit.retrieveUsages(usage_table, 20498, selection_criteria); } catch (OException e) { switch (e.getOlfReturnCode()) { case OLF_RETURN_RETRYABLE_ERROR: OConsole.oprint("An exception occurred. OLF_RETURN_RETRYABLE_FAILURE, Batch is Running Try Later." + e.getLocalizedMessage() + "\n"); break; default: OConsole.oprint("An exception occurred. <" + e.getRetcode() + "> " + e.getLocalizedMessage() + "\n"); break; } usage_table.destroy(); selection_criteria.destroy(); Util.exitFail(); } OConsole.oprint("Success - Displaying Usages"); usage_table.viewTable(); usage_table.destroy(); selection_criteria.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.addFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id "); sb.append("FROM rsk_exposure_defn red "); sb.append("WHERE red.defn_name = 'TestDefinition' "); sb.append("AND red.defn_type = 1"); // defn_type = 1 => Credit exposure definition String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); String facility_name = "NewTestFacility"; Credit.addFacility(facility_name, exp_defn_id, 1); // 1 = is_authorized => facility will be Authorized in the definition int facility_id = Ref.getValue(SHM_USR_TABLES_ENUM.CREDIT_FACILITY_TABLE, facility_name); OConsole.oprint("\nSuccessfully added facility value to exposure definition.\n"); // Typically a facility with no criteria (i.e. lines) added is not that useful and also not editable from GUI. // Therefore, here we should add filter criteria using addFacilityCriteria() API int internal_bu_id = 20001; // this is an example BU Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_INT_BUNIT, internal_bu_id); int legal_entity_id = 20001; // this is an example LE Credit.addFacilityCriteriaValue(exp_defn_id, facility_id, RSK_VALUE_TYPE_ENUM.RSK_VALUE_TYPE_EXT_LENTITY, legal_entity_id); } catch (OException oe) { OConsole.oprint("\nFailed to add facility.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.addFacility() script\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStart of Credit.deleteFacility() script\n"); Table valueTbl = Table.tableNew(); StringBuilder sb = new StringBuilder(); sb.append("SELECT red.exp_defn_id, rf.facility_id "); sb.append("FROM rsk_exposure_defn red, rsk_facility rf "); sb.append(String.format("WHERE red.defn_name = '%s' and rf.facility_number = '%s' and red.exp_defn_id = rf.exp_defn_id AND red.defn_type = 0", "TestDefinition", "ExistingFacility")); String sql = sb.toString(); try { DBaseTable.execISql(valueTbl, sql); int exp_defn_id = valueTbl.getInt("exp_defn_id", 1); int facility_id = valueTbl.getInt("facility_id", 1); Risk.deleteFacility(facility_id, exp_defn_id); OConsole.oprint("\nSuccessfully delete facility value from exposure definition.\n"); } catch (OException oe) { OConsole.oprint("\nFailed to delete facility from definition.\n"); OConsole.oprint("\n" + oe.getMessage() + "\n"); } finally { valueTbl.dispose(); } OConsole.oprint("\nEnd of Credit.deleteFacility() script\n"); } }
```

## Provenance

Embedded pages: `Credit.html`, `Credit_1.html`
