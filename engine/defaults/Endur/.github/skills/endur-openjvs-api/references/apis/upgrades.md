# Upgrades

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Upgrades extends UpgradesBase`

This class provides functionality for assisting with upgrades such as upgrading screen definition, standad scripts.

## Constructors

### `Upgrades`

```java
public Upgrades()
```

No description documented.

## Methods

### `convertRemainingInstruments`

```java
public static void convertRemainingInstruments() throws OException
```

This function will be invoked automatically after certain database upgrades are performed. It performs the same actions as the "Trading Manager -> Misc -> Convert Remaining" menu item. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. This function should not be called by scripters. This is an internal function only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertRemainingInstruments

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadStandardScripts`

```java
public static int loadStandardScripts(java.lang.String input_file_path, java.lang.String filename) throws OException
```

No description documented.

**Parameters**
- input_file_path -
- filename -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadStandardScripts

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadStandardScripts`

```java
public static int loadStandardScripts(java.lang.String input_file_path, java.lang.String filename, Table package_mgmt_filter_tbl) throws OException
```

Load a set of OLF Standard Scripts into the script directories. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. This function should not be called by scripters. This is an internal function only. You must have Directory System Script Super User Permission or Directory Node System Super User Permission to load Standard scripts. Standard Scripts are put in the Script directory System in /Script/Olf_Standard directory and are not allowed to be modified. Reloading scripts will overwrite them. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- input_file_path - path where the script_file_name is located.
- filename - name of file that holds the names of all the scripts to be loaded.
- package_mgmt_filter_tbl -

**Throws**
- OException - OException will be thrown in case of failure.

**AvsFunction:** UPGRADE_LoadStandardScripts

**Example:** Do not use. For internal use by OpenLink personnel only. //Name:Upgrades.loadStandardScripts //Description: Load a set of Olf Customer Scripts into the script directories Upgrades.loadStandardScripts("/tweety/dev/olf", "standard_scripts.out"); The format of the script file is: String script_path - path relative from the directory path for each script int script_type - values of 0, 1 or 2 ( Param, Main, or Display ) Sample Script File Contents are: "standard/process/ANE_Log_Test.mls", 0 "standard/process/STD_Adhoc_test.mls", 1 "standard/process/STD_Batch_test.mls",2 "standard/process/STD_Copy_User_Config_test.mls",1 This upgrade will open script file /tweety/dev/olf/standard_scripts.out Each script in this example is located in /tweety/dev/olf/standard/process The scripts will be loaded into script directory: /Script/Olf_Standard/standard/process, creating subdirectories standard/process if not there.

### `loadCustomerScripts`

```java
public static int loadCustomerScripts(java.lang.String input_file_path, java.lang.String filename) throws OException
```

Load a set of OLF Customer Scripts into the script directories. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. You must have Directory System Script Super User Permission or Directory Node System Super User Permission to load Standard scripts. Customer Scripts are put in Script Directory System in /Script/Olf_Customer/ and are not allowed to be modified. Reloading scripts will overwrite them. This function should not be called by scripters. This is an internal function only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- input_file_path - path where the script_file_name is located.
- filename - name of file that holds the names of all the scripts to be loaded.

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadCustomerScripts

**Example:** Do not use. For internal use by OpenLink personnel only. //NAME: Upgrades.loadCustomerScripts //DESCRIPTION: Load a set of Olf Customer Scripts // into the script directories. Upgrades.loadCustomerScripts( "/tweety/dev/olf", "standard_scripts.out"); The format of the script file is: String script_path - path relative from the directory path for each script int script_type - values of 0, 1 or 2 ( Param, Main, or Display ) Sample Script File Contents are: "standard/process/ANE_Log_Test.mls", 0 "standard/process/STD_Adhoc_test.mls", 1 "standard/process/STD_Batch_test.mls",2 "standard/process/STD_Copy_User_Config_test.mls",1 This upgrade will open script file /tweety/dev/olf/customer_scripts.out Each script in this example is located in /tweety/dev/olf/customer/process The scripts will be loaded into script directory: /Script/Olf_Standard/Customer/process, creating subdirectories customer/process if not there.

### `loadConnexScripts`

```java
public static int loadConnexScripts(java.lang.String input_file_path, java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- input_file_path -
- filename -

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadConnexScripts

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadCustomScripts`

```java
public static int loadCustomScripts(java.lang.String input_file_path, java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- input_file_path -
- filename -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadCustomScripts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ********* Scripts listed in test_package_1.out *************** String dir_path, failure_message, message; Table argt; int retval; SQLHandle ssql = null; argt = context.getArgumentsTable(); // Argt Contains the directory for the .mls file dir_path = argt.getString("dir_path", 1); if (Str.isNull(dir_path) == 0 || Str.len(dir_path) == 0){ failure_message = "Import Directory is not set"; Ask.ok(failure_message); Util.exitFail(); } message = "OpenJvs Script Import: Importing " + "test_package_1" + " Standard Scripts from " + dir_path + "\n"; OConsole.oprint(message); retval = Upgrades.loadCustomScripts(dir_path, "test_package_1.out"); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ failure_message = "UPGRADE_LoadStandard Scripts Failed View Error Log for more Information"; Ask.ok(failure_message); DBMaint.displayErrorInfo(ssql, retval, failure_message); Util.exitFail(); } Util.exitSucceed(); } }

### `loadCustomScripts`

```java
public static int loadCustomScripts(java.lang.String input_file_path, java.lang.String filename, Table package_mgmt_filter_tbl) throws OException
```

v91r1 - The function allows a user to import a customer script package via the Script Package Management screen. It allows imported script to be separated into a direction structure under AVS/Site. The list of scripts and directory structure is supplied in the out_filename argument. this is an optional argument. It defaults to an empty table MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- input_file_path - this is the directory path to the second argument
- filename - this is the filename that contains the list of scripts
- package_mgmt_filter_tbl -

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadCustomScripts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ********* Scripts listed in test_package_1.out *************** String dir_path, failure_message, message; Table argt, script_list; int retval; SQLHandle ssql = null; argt = context.getArgumentsTable(); // Argt Contains the directory for the .mls file dir_path = argt.getString("dir_path", 1); if (Str.isNull(dir_path) == 0 || Str.len(dir_path) == 0){ failure_message = "Import Directory is not set"; Ask.ok(failure_message); Util.exitFail(); } script_list = Util.NULL_TABLE; if (argt.getColNum("script_list") > 0){ script_list = argt.getTable("script_list", 1); } message = "OpenJvs Script Import: Importing " + "test_package_1" + " Standard Scripts from " + dir_path + "\n"; OConsole.oprint(message); retval = Upgrades.loadCustomScripts(dir_path, "test_package_1.out", script_list); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ failure_message = "UPGRADE_LoadStandard Scripts Failed View Error Log for more Information"; Ask.ok(failure_message); DBMaint.displayErrorInfo(ssql, retval, failure_message); Util.exitFail(); } Util.exitSucceed(); } }

### `loadDealEntryScreenDefinitions`

```java
public static int loadDealEntryScreenDefinitions(java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadDealEntryScreenDefinitions

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadDealEntryScreenDefinitions`

```java
public static int loadDealEntryScreenDefinitions(java.lang.String filename, java.lang.String input_file_path) throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -
- input_file_path -

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadDealEntryScreenDefinitions

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadGuiDefinitions`

```java
public static int loadGuiDefinitions(java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadGuiDefinitions

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadGuiDefinitions`

```java
public static int loadGuiDefinitions(java.lang.String filename, java.lang.String input_file_path) throws OException
```

This function is not supported for OpenJVS use. This function is run during an Application Upgrade to insert/update Graphical Interface Definitions including Toolbars and Application Panels. This function should not be called by end users. This is an internal function only. Call this function to insert Gui Objects (Application Panel, Toolbar) in to the screen config database tables. Function not supported. This function should not be called by scripters. This is an internal function only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - name of file that holds the names of all the scripts to be loaded.
- input_file_path - path where the filename is located.

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadGuiDefinitions

**Example:** Do not use. For internal use by OpenLink personnel only.

### `setSystemBaseCurrency`

```java
public static int setSystemBaseCurrency() throws OException
```

Functions not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_SetSystemBaseCurrency

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fx`

```java
public static int fx() throws OException
```

Functions not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_Fx

### `fixupTranScheduleDetailsForOldDeals`

```java
public static int fixupTranScheduleDetailsForOldDeals() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** UPGRADE_FixupTranScheduleDetailsForOldDeals

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixupTranScheduleDetailsForOldDeals`

```java
public static int fixupTranScheduleDetailsForOldDeals(int new_flag) throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_flag -

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_FixupTranScheduleDetailsForOldDeals

**Example:** Do not use. For internal use by OpenLink personnel only.

### `pWRFixupBestAvailableForOldDeals`

```java
public static int pWRFixupBestAvailableForOldDeals() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_PWRFixupBestAvailableForOldDeals

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateScenarioPricingModelMappings`

```java
public static int updateScenarioPricingModelMappings() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateScenarioPricingModelMappings

**Example:** Do not use. For internal use by OpenLink personnel only.

### `addBAVFlagsToTranScheduleDetailsForOldDeals`

```java
public static int addBAVFlagsToTranScheduleDetailsForOldDeals() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** UPGRADE_AddBAVFlagsToTranScheduleDetailsForOldDeals

**Example:** Do not use. For internal use by OpenLink personnel only.

### `addBAVFlagsToTranScheduleDetailsForOldDeals`

```java
public static int addBAVFlagsToTranScheduleDetailsForOldDeals(int new_flag) throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_flag -

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_AddBAVFlagsToTranScheduleDetailsForOldDeals

**Example:** Do not use. For internal use by OpenLink personnel only.

### `insPymtFmlaVariableDefn`

```java
public static int insPymtFmlaVariableDefn() throws OException
```

Functions not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_InsPymtFmlaVariableDefn

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateBarrierOptionsV52toV53`

```java
public static int updateBarrierOptionsV52toV53() throws OException
```

Upgrades Barrier options from V52 to V53 (only to be used when directed to do so by Openlink) Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateBarrierOptionsV52toV53

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateBarrierOptionsV53toV60`

```java
public static int updateBarrierOptionsV53toV60() throws OException
```

This function upgrades barrier options from V53 to V60. The bulk of the change is the generation of resets for the barrier legs. This function should only be used when updating databases to V60 from V53 that contain barrier options. (If the database is pre V53 the function updateBarrierOptionsV52toV53 must be run first). Note: This function may be executed repeatedly, as needed. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateBarrierOptionsV53toV60

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertToParentChildStructure`

```java
public static int convertToParentChildStructure() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertToParentChildStructure

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateBlackSwaptionScenarioPricingModelConfig`

```java
public static int updateBlackSwaptionScenarioPricingModelConfig() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateBlackSwaptionScenarioPricingModelConfig

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateTrinomialScenarioPricingModelConfig`

```java
public static int updateTrinomialScenarioPricingModelConfig() throws OException
```

Do not use this function. For internal use by OpenLink personnel. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateTrinomialScenarioPricingModelConfig

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateMCarloScenarioPricingModelConfig`

```java
public static int updateMCarloScenarioPricingModelConfig() throws OException
```

Do not use. For internal use by OpenLink personnel only. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateMCarloScenarioPricingModelConfig

**Example:** Do not use. For internal use by OpenLink personnel only.

### `resetAvgCompoundPeriodForLogicalLeg`

```java
public static int resetAvgCompoundPeriodForLogicalLeg() throws OException
```

Do not use. For internal use by OpenLink personnel only. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ResetAvgCompoundPeriodForLogicalLeg

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateScenarioVaRConfigs`

```java
public static int updateScenarioVaRConfigs() throws OException
```

Do not use this function. For internal use by OpenLink personnel. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateScenarioVaRConfigs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateScenarioVegaConfigs`

```java
public static int updateScenarioVegaConfigs() throws OException
```

Do not use this function. For internal use by OpenLink personnel. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateScenarioVegaConfigs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateScenarioLocaleSpecificStrings`

```java
public static int updateScenarioLocaleSpecificStrings() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateScenarioLocaleSpecificStrings

**Example:** Do not use. For internal use by OpenLink personnel only.

### `removeCorrelationBidOfferData`

```java
public static int removeCorrelationBidOfferData() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_RemoveCorrelationBidOfferData

**Example:** Do not use. For internal use by OpenLink personnel only.

### `abs`

```java
public static int abs() throws OException
```

Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_Abs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updatePwrLocations`

```java
public static int updatePwrLocations() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdatePwrLocations

**Example:** Do not use. For internal use by OpenLink personnel only.

### `globalEnvSettings`

```java
public static int globalEnvSettings() throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_GlobalEnvSettings

**Example:** Do not use. For internal use by OpenLink personnel only.

### `addScheduleDeliveryDetailForScheduleDelivery`

```java
public static int addScheduleDeliveryDetailForScheduleDelivery() throws OException
```

(Users can not use this function for OpenJVS Scripts). This function is only for app_upgrade. It inserts the rows into the DB table, "schedule_delivery_detail" for the each existing delivery_id in tran_schedule_delivery. This function is used for app_upgrade only. Do not use. For internal use by OpenLink personnel only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_AddScheduleDeliveryDetailForScheduleDelivery

**Example:** Do not use. For internal use by OpenLink personnel only.

### `genericUpgradeScriptProcess`

```java
public static int genericUpgradeScriptProcess(java.lang.String upgrade_string) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- upgrade_string -

**Throws**
- OException

**AvsFunction:** UPGRADE_GenericUpgradeScriptProcess

**Example:** Do not use. For internal use by OpenLink personnel only.

### `genericUpgradeScriptProcess`

```java
public static int genericUpgradeScriptProcess(java.lang.String upgrade_string, java.lang.String upgrade_optional_argument_string) throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- upgrade_string -
- upgrade_optional_argument_string -

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_GenericUpgradeScriptProcess

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateRepoDealsForDVPProcessing`

```java
public static int updateRepoDealsForDVPProcessing() throws OException
```

Upgrades a repo deal and all collateral to V60r2A compliance. V60r2A repo deals introduce DVP collateral. This new collateral type moves the cash settlement associated with the collateral from the repo's events to the collateral's events. All current repos have non-DVP collateral. Additional tables have been created to link the repo and collateral together as well as provide more details on each piece of collateral and its substitutions. This is an internal function, not to be used by custom scripts. Context: Database Upgrade MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateRepoDealsForDVPProcessing

**Example:** Do not use. For internal use by OpenLink personnel only. import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int iReturn; iReturn = Upgrades.updateRepoDealsForDVPProcessing(); if (iReturn == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Ask.ok("Upgrade of Repo Deals v60 succeeded!"); } else { Ask.ok(DBUserTable.dbRetrieveErrorInfo(iReturn, "Upgrade of Repo Deals v60 failed!"); } } }

### `loadStandardJBOClasses`

```java
public static int loadStandardJBOClasses(java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadStandardJBOClasses

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadStandardJBOClasses`

```java
public static int loadStandardJBOClasses(java.lang.String filename, java.lang.String input_file_path) throws OException
```

This function is for Internal OpenLink Use Only. This function must never be used by an OpenJVS script writer. It is used to import OLF Standard OpenComponent classes from file packages. The function is normally called when an application upgrade is issued by OLF or using import packages procedure in Admin Manager. This function is for Internal OpenLink Use Only. The function must not be used in client scripts. Prerequisites: A proper .out file must exist in the packages/scripts directory. The file has to contain OpenComponent directory information and OpenComponent source and class file names Context: If used improperly may bring the system to a halt. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - specifies a .out file that contains information about OpenComponent classes being imported.
- input_file_path - specifies a directory path if different from ./packages/standard/scripts from a bin direcory of the application.

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadStandardJBOClasses

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadCustomerJBOClasses`

```java
public static int loadCustomerJBOClasses(java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadCustomerJBOClasses

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadCustomerJBOClasses`

```java
public static int loadCustomerJBOClasses(java.lang.String filename, java.lang.String input_file_path) throws OException
```

This function is for Internal Use Only. This function must never be used by an OpenJVS script writer. It is used to import OLF Customer OpenComponent classes from file packages. The function is normally called when an application upgrade is issued by OLF or using import packages procedure in Admin Manager. This function must not be used in client scripts. Prerequisites: A proper .out file must exist in the packages/scripts directory. The file has to contain OpenComponent directory information and OpenComponent source and class file names If used improperly may bring the system to a halt. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - specifies a .out file that contains information about OpenComponent classes being imported.
- input_file_path - specifies a directory path if different from ../packages/scripts from a bin direcory of the application.

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LoadCustomerJBOClasses

**Example:** Do not use. For internal use by OpenLink personnel only.

### `blobTranScheduleDetails`

```java
public static int blobTranScheduleDetails() throws OException
```

This function is for OpenLink internal use. This function BLOBs all existing NEW/VALIDATED power deals' tran_schedule_details to increase the performance of retrieving deals. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_BlobTranScheduleDetails

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertFXPairs`

```java
public static int convertFXPairs() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertFXPairs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `avsScriptDetailToClob`

```java
public static int avsScriptDetailToClob() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_AvsScriptDetailToClob

**Example:** Do not use. For internal use by OpenLink personnel only.

### `createGridProperties`

```java
public static int createGridProperties() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_CreateGridProperties

**Example:** Do not use. For internal use by OpenLink personnel only.

### `setFXDefaults`

```java
public static int setFXDefaults() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_SetFXDefaults

**Example:** Do not use. For internal use by OpenLink personnel only.

### `setFXDefaultCurrency`

```java
public static int setFXDefaultCurrency() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_SetFXDefaultCurrency

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateTaxEvents`

```java
public static int updateTaxEvents() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateTaxEvents

**Example:** Do not use. For internal use by OpenLink personnel only.

### `setPPAConfigurationDefaults`

```java
public static int setPPAConfigurationDefaults() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_SetPPAConfigurationDefaults

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateStructuredSecuritiesDealsForOriginalFaceAmount`

```java
public static int updateStructuredSecuritiesDealsForOriginalFaceAmount() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateStructuredSecuritiesDealsForOriginalFaceAmount

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateStructSecDealsForPoolFactorAndAllinRate`

```java
public static int updateStructSecDealsForPoolFactorAndAllinRate() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateStructSecDealsForPoolFactorAndAllinRate

**Example:** Do not use. For internal use by OpenLink personnel only.

### `addFuelToCommScheduleDeliveryAndCommScheduleHeader`

```java
public static int addFuelToCommScheduleDeliveryAndCommScheduleHeader() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_AddFuelToCommScheduleDeliveryAndCommScheduleHeader

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateABSInstruments`

```java
public static int updateABSInstruments() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateABSInstruments

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertABSInstruments`

```java
public static int convertABSInstruments() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertABSInstruments

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateCommoditySchedulingForDaylightSavings`

```java
public static int updateCommoditySchedulingForDaylightSavings() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateCommoditySchedulingForDaylightSavings

**Example:** Do not use. For internal use by OpenLink personnel only.

### `remapSPTToFPCFFORABS`

```java
public static int remapSPTToFPCFFORABS() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_Remap_SPT_To_FP_CF_FOR_ABS

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertGasPhysTlinkDetail`

```java
public static int convertGasPhysTlinkDetail() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertGasPhysTlinkDetail

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateDailyStorageBalances`

```java
public static int updateDailyStorageBalances() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateDailyStorageBalances

**Example:** Do not use. For internal use by OpenLink personnel only.

### `correctStepUpBondABSSpreads`

```java
public static int correctStepUpBondABSSpreads() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_Correct_StepUp_Bond_ABS_Spreads

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertTSeriesDataIECfgsToStdIEDefs`

```java
public static int convertTSeriesDataIECfgsToStdIEDefs() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertTSeriesDataIECfgsToStdIEDefs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateEnergyConversionEffectiveDates`

```java
public static int updateEnergyConversionEffectiveDates() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateEnergyConversionEffectiveDates

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateContractDetailEntitlementsEffectiveDates`

```java
public static int updateContractDetailEntitlementsEffectiveDates() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateContractDetailEntitlementsEffectiveDates

**Example:** Do not use. For internal use by OpenLink personnel only.

### `acctEntriesHeaderUniqIndexString`

```java
public static int acctEntriesHeaderUniqIndexString() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_AcctEntriesHeaderUniqIndexString

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertTSeriesDataCfgIECfgsToStdIEDefs`

```java
public static int convertTSeriesDataCfgIECfgsToStdIEDefs() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertTSeriesDataCfgIECfgsToStdIEDefs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateSwingConstraintsForHourly`

```java
public static int updateSwingConstraintsForHourly() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateSwingConstraintsForHourly

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateSwingRightsForHourly`

```java
public static int updateSwingRightsForHourly() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateSwingRightsForHourly

**Example:** Do not use. For internal use by OpenLink personnel only.

### `dateConfigsForDayStartTime`

```java
public static int dateConfigsForDayStartTime() throws OException
```

Changes saved configurations for the Rate Definition and Energy Conversion screens to account for hourly day start time changes. This function is run by an App Upgrade Script, it should not be used outside of an App Upgrade Script GUI: These configurations could be adjusted manually MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_DateConfigsForDayStartTime

**Example:** Do not use. For internal use by OpenLink personnel only.

### `convertTSeriesAnalysisCfgIECfgsToStdIEDefs`

```java
public static int convertTSeriesAnalysisCfgIECfgsToStdIEDefs() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_ConvertTSeriesAnalysisCfgIECfgsToStdIEDefs

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateBarAndBarHistoryTables`

```java
public static int updateBarAndBarHistoryTables() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateBarAndBarHistoryTables

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateTaxTranTypeLicensing`

```java
public static int updateTaxTranTypeLicensing() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateTaxTranTypeLicensing

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateRateDefsForHourly`

```java
public static int updateRateDefsForHourly() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateRateDefsForHourly

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateWellheadProduct`

```java
public static int updateWellheadProduct() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateWellheadProduct

**Example:** Do not use. For internal use by OpenLink personnel only.

### `createConfigurableVolDomainsFromLegacyVolDomains`

```java
public static int createConfigurableVolDomainsFromLegacyVolDomains() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_CreateConfigurableVolDomainsFromLegacyVolDomains

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateCTLSetupConfig`

```java
public static int updateCTLSetupConfig() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateCTLSetupConfig

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updatePwrPhysTables`

```java
public static int updatePwrPhysTables() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdatePwrPhysTables

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateTaxJurisdictionEntity`

```java
public static int updateTaxJurisdictionEntity() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_UpdateTaxJurisdictionEntity

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixVolumeTypesForCMotion`

```java
public static int fixVolumeTypesForCMotion() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_FixVolumeTypesForCMotion

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixDealSideVolumePrecision`

```java
public static int fixDealSideVolumePrecision() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_FixDealSideVolumePrecision

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixupCommScheduleDateRange`

```java
public static int fixupCommScheduleDateRange() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** UPGRADE_FixupCommScheduleDateRange

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixupCommScheduleDateRange`

```java
public static int fixupCommScheduleDateRange(int formal_tran_num) throws OException
```

Changing the volume type of a schedule detail record would corrupt the start/end date. This function corrects it. MINIMUM_SYSTEM_VERSION: V82R2

**Parameters**
- formal_tran_num - Optional, specific tran num to operate on.

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_FixupCommScheduleDateRange

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixPlannedMeasureForUnscheduled`

```java
public static int fixPlannedMeasureForUnscheduled() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** UPGRADE_FixPlannedMeasureForUnscheduled

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixPlannedMeasureForUnscheduled`

```java
public static int fixPlannedMeasureForUnscheduled(int check_new_hierarchy) throws OException
```

Restores planned measure which would be lost after running fixVolumeTypesForCMotion MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- check_new_hierarchy - Do not use; defaults to 1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_FixPlannedMeasureForUnscheduled

**Example:** Do not use. For internal use by OpenLink personnel only.

### `upgradeLcAgreementNotionalValues`

```java
public static int upgradeLcAgreementNotionalValues() throws OException
```

This Loads the Agreement Information using previous queries, then stores the information using newer procedures. MINIMUM_SYSTEM_VERSION: V91R1

**Throws**
- OException - An exception will throw if called from toolkit application.

**AvsFunction:** UPGRADE_LCAgreementNotionalValues

**Example:** Do not use. For internal use by OpenLink personnel only.

### `updateFraCashSettlementDates`

```java
public static int updateFraCashSettlementDates() throws OException
```

This queries all existing FRAs with incorrect cash settlement event dates, corrects them and updates them.

**Throws**
- OException

**AvsFunction:** UPGRADE_UpdateFraCashSettlementDates

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJar`

```java
public static int loadOtkJar(java.lang.String filename, java.lang.String output_project_name) throws OException
```

For internal OpenLink use only.

**Parameters**
- filename -
- output_project_name -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJar`

```java
public static int loadOtkJar(java.lang.String filename, java.lang.String output_project_name, java.lang.String input_file_path) throws OException
```

For internal OpenLink use only.

**Parameters**
- filename -
- output_project_name -
- input_file_path -

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar

**Example:** Do not use. For internal use by OpenLink personnel only.

### `deleteOtkJar`

```java
public static int deleteOtkJar(java.lang.String project_name) throws OException
```

For internal OpenLink use only.

**Parameters**
- project_name -

**Throws**
- OException

**AvsFunction:** UPGRADE_DeleteOtkJar

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJarPackageInstaller`

```java
public static int loadOtkJarPackageInstaller(java.lang.String filename, java.lang.String output_project_name) throws OException
```

For internal OpenLink use only.

**Parameters**
- filename - Jar file name
- output_project_name - Project name

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar_PackageInstaller

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJarPackageInstaller`

```java
public static int loadOtkJarPackageInstaller(java.lang.String filename, java.lang.String output_project_name, java.lang.String input_file_path) throws OException
```

For internal OpenLink use only. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- filename - Jar file name
- output_project_name - Project name
- input_file_path - Directory name under build

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar_PackageInstaller

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJarRunPackageInstaller`

```java
public static int loadOtkJarRunPackageInstaller(java.lang.String package_name) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkJarPackageUninstaller`

```java
public static int loadOtkJarPackageUninstaller(java.lang.String package_name) throws OException
```

For internal OpenLink use only. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- package_name - Package name (==project name)

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar_PackageUninstaller

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJarInstallPackage`

```java
public static int loadOtkJarInstallPackage(java.lang.String filename, java.lang.String output_project_name) throws OException
```

For internal OpenLink use only.

**Parameters**
- filename - Jar file name
- output_project_name - Project name

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar_InstallPackage

**Example:** Do not use. For internal use by OpenLink personnel only.

### `loadOtkJarInstallPackage`

```java
public static int loadOtkJarInstallPackage(java.lang.String filename, java.lang.String output_project_name, java.lang.String input_file_path) throws OException
```

For internal OpenLink use only. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- filename - Jar file name
- output_project_name - Project name
- input_file_path - Path under build

**Throws**
- OException

**AvsFunction:** UPGRADE_LoadOtkJar_InstallPackage

**Example:** Do not use. For internal use by OpenLink personnel only.

### `deleteOtkPackage`

```java
public static int deleteOtkPackage(java.lang.String package_name) throws OException
```

No description documented.

**Throws**
- OException

### `deleteOtkPackage`

```java
public static int deleteOtkPackage(java.lang.String package_name, int delete_installed) throws OException
```

For internal OpenLink use only. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- package_name - Name of package
- delete_installed - true to delete an installed package

**Throws**
- OException

**AvsFunction:** UPGRADE_DeleteOtkPackage

**Example:** For internal OpenLink use only.

### `installConnexPluginPackage`

```java
public static int installConnexPluginPackage(java.lang.String package_name) throws OException
```

For internal OpenLink use only.

**Parameters**
- package_name - connex package name

**Returns:** Throw OException on failure.

**Throws**
- OException

**AvsFunction:** UPGRADE_ScriptPackagesByMode

**Example:** For internal OpenLink use only.

### `installConnexPluginPackage`

```java
public static int installConnexPluginPackage(java.lang.String package_name, int update_mode) throws OException
```

For internal OpenLink use only. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- package_name - connex package name
- update_mode - 1=install full package, 0=install stub only

**Returns:** Throw OException on failure.

**Throws**
- OException

**AvsFunction:** UPGRADE_ScriptPackagesByMode

**Example:** For internal OpenLink use only.

### `uninstallConnexPackage`

```java
public static int uninstallConnexPackage(java.lang.String package_name) throws OException
```

For internal use only. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- package_name - connex package name

**Returns:** throw OException on failure

**Throws**
- OException

**AvsFunction:** UPGRADE_UninstallConnexPackage

**Example:** For internal usage only.

### `loadOtkStub`

```java
public static int loadOtkStub(java.lang.String filename, java.lang.String output_project_name) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStub`

```java
public static int loadOtkStub(java.lang.String filename, java.lang.String output_project_name, java.lang.String input_file_path) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStubPackageInstaller`

```java
public static int loadOtkStubPackageInstaller(java.lang.String filename, java.lang.String output_project_name) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStubPackageInstaller`

```java
public static int loadOtkStubPackageInstaller(java.lang.String filename, java.lang.String output_project_name, java.lang.String input_file_path) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStubRunPackageInstaller`

```java
public static int loadOtkStubRunPackageInstaller(java.lang.String package_name) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStubPackageUninstaller`

```java
public static int loadOtkStubPackageUninstaller(java.lang.String package_name) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStubInstallPackage`

```java
public static int loadOtkStubInstallPackage(java.lang.String filename, java.lang.String output_project_name) throws OException
```

No description documented.

**Throws**
- OException

### `loadOtkStubInstallPackage`

```java
public static int loadOtkStubInstallPackage(java.lang.String filename, java.lang.String output_project_name, java.lang.String input_file_path) throws OException
```

No description documented.

**Throws**
- OException

### `deleteOtkStub`

```java
public static int deleteOtkStub(java.lang.String project_name) throws OException
```

No description documented.

**Throws**
- OException

### `setDefaultLocAdjUDP_worker`

```java
public static int setDefaultLocAdjUDP_worker( Table tranNumTable) throws OException
```

This function should not be called by general scripters. The function relates to system Upgrades and is not intended for general use. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tranNumTable - List of tran_num

**Returns:** 1 - succeed

**Throws**
- OException

**AvsFunction:** UPGRADE_FixTsdLocAdjUDPworkers

**Example:** Do not use. For internal use by system personnel only.

### `upgradeNomDateForPPANomsWorker`

```java
public static int upgradeNomDateForPPANomsWorker( Table statTable, Table nomTable) throws OException
```

This function is not intended for general use. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- statTable - update status table
- nomTable - list of delivery_id

**Returns:** OLF_RETURN_SUCCEED on success.

**Throws**
- OException

**AvsFunction:** UPGRADE_fix_nom_date_for_PPA_worker

**Example:** Not intended for general use.

### `upgradeNominationDateForPPANoms`

```java
public static int upgradeNominationDateForPPANoms( Table statTable) throws OException
```

This function should not be called by general scripters. The function relates to system Upgrades and is not intended for general use. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- statTable - update status table

**Returns:** OLF_RETURN_SUCCEED on success.

**Throws**
- OException

**AvsFunction:** UPGRADE_fix_nom_date_for_PPA_dispatcher

**Example:** Not intended for general use.

### `upgradeNominationDateForPPANoms`

```java
public static int upgradeNominationDateForPPANoms( Table statTable, Table pipelines) throws OException
```

This function should not be called by general scripters. The function relates to system Upgrades and is not intended for general use. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- statTable - update status table
- pipelines - optional table of pipeline list.

**Returns:** OLF_RETURN_SUCCEED on success.

**Throws**
- OException

**AvsFunction:** UPGRADE_fix_nom_date_for_PPA_dispatcher

**Example:** Not intended for general use.

### `FixMissingNominatedTsds`

```java
public static int FixMissingNominatedTsds() throws OException
```

This function first tries to find missing nominated tsds and then fix them all. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException

**AvsFunction:** UPGRADE_FixMissingNominatedTsds

**Example:** import com.olf.openjvs.*; public class FixMissingNominatedTsds implements IScript { public void execute(IContainerContext context) throws OException { Upgrades.FixMissingNominatedTsds(); } }

### `fixCommTransitRatedefFees`

```java
public static int fixCommTransitRatedefFees() throws OException
```

fixes up rate def fees on comm transit deals MINIMUM_SYSTEM_VERSION: V14

**Throws**
- OException

**AvsFunction:** UPGRADE_FixCommTransitRatedefFees

**Example:** Do not use. For internal use by OpenLink personnel only.

### `genericClusteredUpgradeScriptProcess`

```java
public static int genericClusteredUpgradeScriptProcess(java.lang.String script_name) throws OException
```

Function not supported. This function should not be called by scripters. This is an internal function only. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- script_name -

**Throws**
- OException

**AvsFunction:** UPGRADE_GenericClusteredUpgradeScriptProcess

**Example:** Do not use. For internal use by OpenLink personnel only.

### `deleteNonBAVDeliveryTickets`

```java
public static int deleteNonBAVDeliveryTickets() throws OException
```

This method is an optional app upgrade to delete non bav delivery tickets in the database. It is intended for OpenLink personnel use only. MINIMUM_SYSTEM_VERSION: V17

**Returns:** 1 on success. OException on failure

**Throws**
- OException

**AvsFunction:** UPGRADE_DeleteNonBAVDeliveryTickets

**Example:** Do not use. For internal use by OpenLink personnel only.

### `fixFeeIDsForExistingDeals`

```java
public static int fixFeeIDsForExistingDeals() throws OException
```

No description documented.

**Throws**
- OException

## Source examples

```java
Do not use. For internal use by OpenLink personnel only.
```

```java
Do not use. For internal use by OpenLink personnel only. //Name:Upgrades.loadStandardScripts //Description: Load a set of Olf Customer Scripts into the script directories Upgrades.loadStandardScripts("/tweety/dev/olf", "standard_scripts.out"); The format of the script file is: String script_path - path relative from the directory path for each script int script_type - values of 0, 1 or 2 ( Param, Main, or Display ) Sample Script File Contents are: "standard/process/ANE_Log_Test.mls", 0 "standard/process/STD_Adhoc_test.mls", 1 "standard/process/STD_Batch_test.mls",2 "standard/process/STD_Copy_User_Config_test.mls",1 This upgrade will open script file /tweety/dev/olf/standard_scripts.out Each script in this example is located in /tweety/dev/olf/standard/process The scripts will be loaded into script directory: /Script/Olf_Standard/standard/process, creating subdirectories standard/process if not there.
```

```java
Do not use. For internal use by OpenLink personnel only. //NAME: Upgrades.loadCustomerScripts //DESCRIPTION: Load a set of Olf Customer Scripts // into the script directories. Upgrades.loadCustomerScripts( "/tweety/dev/olf", "standard_scripts.out"); The format of the script file is: String script_path - path relative from the directory path for each script int script_type - values of 0, 1 or 2 ( Param, Main, or Display ) Sample Script File Contents are: "standard/process/ANE_Log_Test.mls", 0 "standard/process/STD_Adhoc_test.mls", 1 "standard/process/STD_Batch_test.mls",2 "standard/process/STD_Copy_User_Config_test.mls",1 This upgrade will open script file /tweety/dev/olf/customer_scripts.out Each script in this example is located in /tweety/dev/olf/customer/process The scripts will be loaded into script directory: /Script/Olf_Standard/Customer/process, creating subdirectories customer/process if not there.
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ********* Scripts listed in test_package_1.out *************** String dir_path, failure_message, message; Table argt; int retval; SQLHandle ssql = null; argt = context.getArgumentsTable(); // Argt Contains the directory for the .mls file dir_path = argt.getString("dir_path", 1); if (Str.isNull(dir_path) == 0 || Str.len(dir_path) == 0){ failure_message = "Import Directory is not set"; Ask.ok(failure_message); Util.exitFail(); } message = "OpenJvs Script Import: Importing " + "test_package_1" + " Standard Scripts from " + dir_path + "\n"; OConsole.oprint(message); retval = Upgrades.loadCustomScripts(dir_path, "test_package_1.out"); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ failure_message = "UPGRADE_LoadStandard Scripts Failed View Error Log for more Information"; Ask.ok(failure_message); DBMaint.displayErrorInfo(ssql, retval, failure_message); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ********* Scripts listed in test_package_1.out *************** String dir_path, failure_message, message; Table argt, script_list; int retval; SQLHandle ssql = null; argt = context.getArgumentsTable(); // Argt Contains the directory for the .mls file dir_path = argt.getString("dir_path", 1); if (Str.isNull(dir_path) == 0 || Str.len(dir_path) == 0){ failure_message = "Import Directory is not set"; Ask.ok(failure_message); Util.exitFail(); } script_list = Util.NULL_TABLE; if (argt.getColNum("script_list") > 0){ script_list = argt.getTable("script_list", 1); } message = "OpenJvs Script Import: Importing " + "test_package_1" + " Standard Scripts from " + dir_path + "\n"; OConsole.oprint(message); retval = Upgrades.loadCustomScripts(dir_path, "test_package_1.out", script_list); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ failure_message = "UPGRADE_LoadStandard Scripts Failed View Error Log for more Information"; Ask.ok(failure_message); DBMaint.displayErrorInfo(ssql, retval, failure_message); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
Do not use. For internal use by OpenLink personnel only. import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int iReturn; iReturn = Upgrades.updateRepoDealsForDVPProcessing(); if (iReturn == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Ask.ok("Upgrade of Repo Deals v60 succeeded!"); } else { Ask.ok(DBUserTable.dbRetrieveErrorInfo(iReturn, "Upgrade of Repo Deals v60 failed!"); } } }
```

```java
For internal OpenLink use only.
```

```java
For internal usage only.
```

```java
Do not use. For internal use by system personnel only.
```

```java
Not intended for general use.
```

```java
import com.olf.openjvs.*; public class FixMissingNominatedTsds implements IScript { public void execute(IContainerContext context) throws OException { Upgrades.FixMissingNominatedTsds(); } }
```

## Provenance

Embedded pages: `Upgrades.html`, `Upgrades_1.html`
