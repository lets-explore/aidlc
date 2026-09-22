# OpsDashboard

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OpsDashboard extends java.lang.Object`

This class provides access to OPS Dashboard functionality

## Constructors

### `OpsDashboard`

```java
public OpsDashboard()
```

No description documented.

## Methods

### `runDatasetByName`

```java
public static int runDatasetByName(java.lang.String DatasetName, int LoggingLevel) throws com.olf.openjvs.OException
```

This method will load a Dataset by Name, process any associated Data Source and generate Metrics. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001284 is required.

**Parameters**
- DatasetName - The Dataset Name to be loaded and processed
- LoggingLevel - The logging level will switch on the Logging Level for Dataset processing

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_RunDatasetByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try{ OConsole.oprint("Dashboard Sample Script - Run Dataset by Name [Test Dataset]"); OpsDashboard.runDatasetByName("Test Dataset", DSD_LOGGING_ENUM.DSD_LOGGING_LOW.toInt()); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `runDatasetById`

```java
public static int runDatasetById(int DatasetId, int LoggingLevel) throws com.olf.openjvs.OException
```

This method will load a Dataset by ID, process any associated Data Source and generate Metrics. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001284 is required.

**Parameters**
- DatasetId - The Dataset ID to be loaded and processed
- LoggingLevel - The logging level will switch on the Logging Level for Dataset processing

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_RunDatasetById

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try{ OConsole.oprint("Dashboard Sample Script - Run Dataset by ID [20001]"); OpsDashboard.runDatasetById(20001, DSD_LOGGING_ENUM.DSD_LOGGING_LOW.toInt()); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `addKpi`

```java
public static int addKpi(java.lang.String KpiName, java.lang.String KpiDesc, java.lang.String KpiLabel, int KpiType, int KpiCurrency) throws com.olf.openjvs.OException
```

This method will allow you to create a unique KPI based on the supplied name.It is important to note that all of the KPI functions use the KPI name for reference purposes. A KPI holds the relationship between two values the Actual or Current value and a Target value. The KPI functionality can be used to provide a formatted table of data back to the Dashboard functionality for display. Each KPI holds a single named relationship and these can be put together to form tables of data using the Scorecard functions. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002190 is required.

**Parameters**
- KpiName - The unique name for the KPI
- KpiDesc - The KPI Description string
- KpiLabel - The KPI Label string
- KpiType - The KPI Type values are shown below: 1 - Formatted for Doubles 2 - Formatted for Integers
- KpiCurrency - The KPI Currency (optional)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_AddKpi

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add KPI\n"); OpsDashboard.addKpi("FX_GBP", "GBP FX Value", "GBP/USD", 1, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); OpsDashboard.addKpi("FX_EUR", "EUR FX Value", "EUR/USD", 1, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR")); OpsDashboard.addKpi("FX_JPY", "JPY FX Value", "USD/JPY", 1, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "JPY")); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateKpi`

```java
public static int updateKpi(java.lang.String KpiName, double ActualValue, int ActualDate, double TargetValue, int TargetDate) throws com.olf.openjvs.OException
```

This method will allow you to modify the current values of an unique KPI and update the Actual and Target values and associated dates. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002192 is required.

**Parameters**
- KpiName - The unique name for the KPI
- ActualValue - A double based actual or current value amount
- ActualDate - The Julian Date that the Actual Amount represents
- TargetValue - A double based target value amount
- TargetDate - The Julian Date that the Target Amount represents

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateKpi

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Values\n"); int businessJulianDate = Util.getBusinessDate(); // Update Actual and Target at the same time OpsDashboard.updateKpi("FX_GBP", 1.6230, businessJulianDate, 1.63000, businessJulianDate); // Update Actual Separately OpsDashboard.updateKpiActual("FX_EUR", 1.3100, businessJulianDate); // Update Target Separately OpsDashboard.updateKpiTarget("FX_EUR", 1.3080, businessJulianDate); // Use Rolling Method OpsDashboard.updateKpiActualMovingTarget("FX_JPY", 103.935, businessJulianDate+1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateKpiLabel`

```java
public static int updateKpiLabel(java.lang.String KpiName, java.lang.String KpiLabel, java.lang.String KpiDesc) throws com.olf.openjvs.OException
```

This method will allow you to update an unique KPI configuration and replace the existing Label and Description strings. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002190 is required.

**Parameters**
- KpiName - The unique name for the KPI
- KpiLabel - The KPI Label that will replace the existing string value
- KpiDesc - The KPI Label that will replace the existing string value

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateKpiLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Label\n"); OpsDashboard.updateKpiLabel("FX_GBP", "Store the GBP FX Value", "GBP/USD"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateKpiCurrency`

```java
public static int updateKpiCurrency(java.lang.String KpiName, int KpiCurrency) throws com.olf.openjvs.OException
```

This method will allow you to update a unique KPI configuration and replace the existing currency value. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002190 is required.

**Parameters**
- KpiName - The unique name for the KPI
- KpiCurrency - The KPI Currency ID that will replace the existing integer value

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateKpiCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Currency\n"); OpsDashboard.updateKpiCurrency("FX_GBP", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateKpiActual`

```java
public static int updateKpiActual(java.lang.String KpiName, double ActualValue, int ActualDate) throws com.olf.openjvs.OException
```

This method will allow you to modify the current values of an unique KPI and update the Actual value and associated date. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002192 is required.

**Parameters**
- KpiName - The unique name for the KPI
- ActualValue - A double based actual or current value amount
- ActualDate - The Julian Date that the Actual Amount represents

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateKpiActual

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Values\n"); int businessJulianDate = Util.getBusinessDate(); // Update Actual and Target at the same time OpsDashboard.updateKpi("FX_GBP", 1.6230, businessJulianDate, 1.63000, businessJulianDate); // Update Actual Separately OpsDashboard.updateKpiActual("FX_EUR", 1.3100, businessJulianDate); // Update Target Separately OpsDashboard.updateKpiTarget("FX_EUR", 1.3080, businessJulianDate); // Use Rolling Method OpsDashboard.updateKpiActualMovingTarget("FX_JPY", 103.935, businessJulianDate+1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateKpiActualMovingTarget`

```java
public static int updateKpiActualMovingTarget(java.lang.String KpiName, double ActualValue, int ActualDate) throws com.olf.openjvs.OException
```

This method will allow you to update an unique KPI and update the Actual value and associated date. If the Actual date is greater than the currently stored Target date the Actual value and date will overwrite the Target value and date. This provides for a convenient rolling mechanism used to display FX and exchange values. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002192 is required.

**Parameters**
- KpiName - The unique name for the KPI
- ActualValue - A double based actual or current value amount
- ActualDate - The Julian Date that the Actual Amount represents

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateKpiActualMovingTarget

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Values\n"); int businessJulianDate = Util.getBusinessDate(); // Update Actual and Target at the same time OpsDashboard.updateKpi("FX_GBP", 1.6230, businessJulianDate, 1.63000, businessJulianDate); // Update Actual Separately OpsDashboard.updateKpiActual("FX_EUR", 1.3100, businessJulianDate); // Update Target Separately OpsDashboard.updateKpiTarget("FX_EUR", 1.3080, businessJulianDate); // Use Rolling Method OpsDashboard.updateKpiActualMovingTarget("FX_JPY", 103.935, businessJulianDate+1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateKpiTarget`

```java
public static int updateKpiTarget(java.lang.String KpiName, double TargetValue, int TargetDate) throws com.olf.openjvs.OException
```

This method will allow you to modify the current values of an unique KPI and update the Target value and associated date. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002192 is required.

**Parameters**
- KpiName - The unique name for the KPI
- TargetValue - A double based target value amount
- TargetDate - The Julian Date that the Target Amount represents

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateKpiTarget

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Values\n"); int businessJulianDate = Util.getBusinessDate(); // Update Actual and Target at the same time OpsDashboard.updateKpi("FX_GBP", 1.6230, businessJulianDate, 1.63000, businessJulianDate); // Update Actual Separately OpsDashboard.updateKpiActual("FX_EUR", 1.3100, businessJulianDate); // Update Target Separately OpsDashboard.updateKpiTarget("FX_EUR", 1.3080, businessJulianDate); // Use Rolling Method OpsDashboard.updateKpiActualMovingTarget("FX_JPY", 103.935, businessJulianDate+1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteKpi`

```java
public static int deleteKpi(java.lang.String KpiName) throws com.olf.openjvs.OException
```

This method will allow you to delete a unique KPI based on the supplied name. The KPI cannot be deleted if it is being used in either a scorecard or if it has been configured on a Dashboard. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002191 is required.

**Parameters**
- KpiName - The unique name for the KPI

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_DeleteKpi

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete KPI\n"); OpsDashboard.deleteKpi("FX_GBP"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `createScorecardKpiList`

```java
public static int createScorecardKpiList(com.olf.openjvs.Table KpiList) throws com.olf.openjvs.OException
```

This method will return a correctly created KPI LIST table if it is passed and create table structure. The table returned will contain the two fields shown below: kpi_id integer kpi_name string It should be noted that that while it may be convenient to create a Scorecard with the all of the associated KPIs initially defined this is by no means mandatory and KPIs can be added to an existing Scorecard in an ad-hoc manner using an alternate method. Only the kpi_name field needs to be populated in the table the kpi_id field will be populate when the table is used by the addScorecard method. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1

**Parameters**
- KpiList - An allocated table that will be correctly created to hold a list of KPIs

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_CreateScorecardKpiList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add Scorecard\n"); Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createScorecardKpiList(pList); pList.addNumRows(2); pList.setString("kpi_name", 1, "FX_GBP"); pList.setString("kpi_name", 2, "FX_EUR"); // Create Scorecard OpsDashboard.addScorecard("FX_CURRENCIES", "Currency List", 0, pList); // Now Tidy up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `addScorecard`

```java
public static int addScorecard(java.lang.String ScorecardName, java.lang.String ScorecardDesc, int ScorecardType, com.olf.openjvs.Table KpiList) throws com.olf.openjvs.OException
```

This method will allow you to create a unique Scorecard based on the supplied name. It is important to note that all of the Scorecard functions use the Scorecard name for reference purposes. A Scorecard is simply a container for any number of associated KPI records and this allows us to present the a formatted table of KPI data back to the Dashboard for display. If an empty or NULL KpiList table is passed to the function the Scorecard will still be created however the Scorecard will need to be configured using the updateScorecardAddKpi method. Note: The same KPI can be made available on multiple Scorecards if required. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002190 is required.

**Parameters**
- ScorecardName - The unique name for the Scorecard
- ScorecardDesc - The Scorecard Description string
- ScorecardType - The Scorecard Type integer value is for future enhancements and not currently supported
- KpiList - A table containing zero or more rows of associated KPI names

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_AddScorecard

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add Scorecard\n"); Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createScorecardKpiList(pList); pList.addNumRows(2); pList.setString("kpi_name", 1, "FX_GBP"); pList.setString("kpi_name", 2, "FX_EUR"); // Create Scorecard OpsDashboard.addScorecard("FX_CURRENCIES", "Currency List", 0, pList); // Now Tidy up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateScorecardAddKpi`

```java
public static int updateScorecardAddKpi(java.lang.String ScorecardName, java.lang.String KpiName) throws com.olf.openjvs.OException
```

This method will allow you to add / append the named KPI to the named Scorecard. It is important to note that all of the Scorecard functions use the Scorecard name for reference purposes. The named KPI is added to the bottom of the Scorecard KPI list. The same KPI can be added to a Scorecard multiple times if required. If you wish to provide an ordered list of KPIs to a scorecard then use the KPI List on either the addScorecard or updateScorecardKpiList methods. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002190 is required.

**Parameters**
- ScorecardName - The unique name for the Scorecard
- KpiName - The KPI Name to be associated with a Scorecard

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateScorecardAddKpi

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add KPI to Scorecard\n"); // Add KPI to an existing Scorecard OpsDashboard.updateScorecardAddKpi("FX_CURRENCIES", "FX_JPY"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateScorecardKpiList`

```java
public static int updateScorecardKpiList(java.lang.String ScorecardName, com.olf.openjvs.Table KpiList) throws com.olf.openjvs.OException
```

This method will allow you to update an existing Scorecard based on the supplied name and replace the list of named KPIs with the list supplied. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002190 is required.

**Parameters**
- ScorecardName - The unique name for the Scorecard
- KpiList - A table containing zero or more rows of associated KPI names

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateScorecardKpiList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Replace KPI List for Scorecard\n"); Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createScorecardKpiList(pList); pList.addNumRows(3); pList.setString("kpi_name", 1, "FX_JPY"); pList.setString("kpi_name", 2, "FX_EUR"); pList.setString("kpi_name", 3, "FX_GBP"); // Update Scorecard and replace KPI list / order OpsDashboard.updateScorecardKpiList("FX_CURRENCIES", pList); // Now Tidy up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteScorecard`

```java
public static int deleteScorecard(java.lang.String ScorecardName) throws com.olf.openjvs.OException
```

This method will allow you to delete a unique Scorecard based on the supplied name. The Scorecard cannot be deleted if it is configured for use on a Dashboard. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2002191 is required.

**Parameters**
- ScorecardName - The unique name for the Scorecard

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_DeleteScorecard

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete Scorecard\n"); // Remove Scorecard OpsDashboard.deleteScorecard("FX_CURRENCIES"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `addIndicator`

```java
public static int addIndicator(java.lang.String IndicatorName, java.lang.String IndicatorDesc, int IndicatorDataType) throws com.olf.openjvs.OException
```

This method will allow you to create a unique Indicator based on the supplied name. It is important to note that all of the Indicator functions use the Indicator name for reference purposes. An Indicator is used to directly update a value on an active Dashboard however the information is also stored so that a Dashboard that starts up will also see the same value. Indicators can be used to imediately and dynamically update active Dashboards. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001300 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- IndicatorDesc - The Indicator Description string
- IndicatorDataType - The Indicator Data Type list is shown below: 1 - Table 2 - Integer value 3 - Date Value 4 - String Value 5 - Double Value 6 - Currency Value (Integer and Double) 7 - Boolean value 8 - Alert Value (Integer and String)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_AddIndicator

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create on of each Indicator Type\n"); // Create one of each Indicator type OpsDashboard.addIndicator("IND_TEST_INTEGER", "Integer Indicator", 2); OpsDashboard.addIndicator("IND_TEST_DATE", "Date Indicator (Julian Date)", 3); OpsDashboard.addIndicator("IND_TEST_BOOLEAN", "Boolean Indicator ", 7); OpsDashboard.addIndicator("IND_TEST_STRING", "String Indicator", 4); OpsDashboard.addIndicator("IND_TEST_DOUBLE", "Double Indicator", 5); OpsDashboard.addIndicator("IND_TEST_CURRENCY", "Currency Indicator", 6); OpsDashboard.addIndicator("IND_TEST_ALERT", "Alert Indicator", 8); OpsDashboard.addIndicator("IND_TEST_TABLE", "Table Indicator", 1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteIndicator`

```java
public static int deleteIndicator(java.lang.String IndicatorName) throws com.olf.openjvs.OException
```

This method will allow you to delete a unique Indicator based on the supplied name. The Indicator cannot be deleted if it is configured for use on a Dashboard. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001301 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_DeleteIndicator

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete Indicator\n"); // Remove an Indicator OpsDashboard.deleteIndicator("IND_TEST_INTEGER"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicator`

```java
public static int setIndicator(java.lang.String IndicatorName, int IndicatorDataType, int IntegerValue, double DoubleValue, java.lang.String StringValue, com.olf.openjvs.Table TableValue) throws com.olf.openjvs.OException
```

This generic method will allow you to set and imediately broadcast to any active Dashboard any type of Indicator value. However we recommend using the specific methods provided. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- IndicatorDataType - The Indicator Data Type list is shown below: 1 - Table 2 - Integer value 3 - Date Value 4 - String Value 5 - Double Value 6 - Currency Value (Integer and Double) 7 - Boolean value 8 - Alert Value (Integer and String)
- IntegerValue - The Indicator value (Integer)
- DoubleValue - The Indicator value (Double)
- StringValue - The Indicator value (String)
- TableValue - The Indicator value (Table)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicator

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorInteger`

```java
public static int setIndicatorInteger(java.lang.String IndicatorName, int IntegerValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard an integer value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- IntegerValue - The Indicator value (Integer)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorInteger

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorBoolean`

```java
public static int setIndicatorBoolean(java.lang.String IndicatorName, int BooleanValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard a boolean value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- BooleanValue - The Indicator value (Boolean / Integer)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorBoolean

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorDate`

```java
public static int setIndicatorDate(java.lang.String IndicatorName, int JulianDateValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard a Julian Date value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- JulianDateValue - The Indicator value (Julian Date / Integer)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorString`

```java
public static int setIndicatorString(java.lang.String IndicatorName, java.lang.String StringValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard a string value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- StringValue - The Indicator value (String)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorCurrency`

```java
public static int setIndicatorCurrency(java.lang.String IndicatorName, int CurrencyValue, double DoubleValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard a Currency and Amount value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- CurrencyValue - The Curency ID (Integer)
- DoubleValue - The Amount value (Double)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorDouble`

```java
public static int setIndicatorDouble(java.lang.String IndicatorName, double DoubleValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard a double value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- DoubleValue - The Indicator value (Double)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorTable`

```java
public static int setIndicatorTable(java.lang.String IndicatorName, com.olf.openjvs.Table TableValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard a Table of Data for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- TableValue - The Table Value (Table)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setIndicatorAlert`

```java
public static int setIndicatorAlert(java.lang.String IndicatorName, int IntegerValue, java.lang.String StringValue) throws com.olf.openjvs.OException
```

This method will allow you to set and imediately broadcast to any active Dashboard an Alert, Type and Message value for an unique Indicator based on the supplied name. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001302 is required.

**Parameters**
- IndicatorName - The unique name for the Indicator
- IntegerValue - The Alert Type ID (Integer)
- StringValue - The Alert Message value (String)

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_SetIndicatorAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `createAlertIndicatorList`

```java
public static int createAlertIndicatorList(com.olf.openjvs.Table AlertList) throws com.olf.openjvs.OException
```

This method will return a created Alert List table when passed an empty table. The table returned will contain the three fields shown below: dsd_indicator_id integer dsd_indicator_name string dsd_indicator_label string This function should be used in conjunction with the OpsDashboard.addAlertList method. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1

**Parameters**
- AlertList - An allocated table that will be correctly created to hold the Alert Indicator list

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_CreateAlertIndicatorList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create Alert List\n"); // Create Indicators OpsDashboard.addIndicator("ALERT_ACCOUNTING", "Alerts from Back Office Accounting", 8); OpsDashboard.addIndicator("ALERT_DOCUMENTS", "Alerts from Back Office Documentation", 8); // Create the list of Indicators Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createAlertIndicatorList(pList); pList.addNumRows(2); pList.setString("dsd_indicator_name", 1, "ALERT_ACCOUNTING"); pList.setString("dsd_indicator_label", 1, "Accounting"); pList.setString("dsd_indicator_name", 2, "ALERT_DOCUMENTS"); pList.setString("dsd_indicator_label", 2, "Back Office Documents"); // Create the Alert List to capture Indicators OpsDashboard.addAlertList("ALERT_LIST_BACKOFFICE", "Alert List for Back Office", pList); // Tidy up pList.dispose(); // Create another Indicator OpsDashboard.addIndicator("ALERT_TRADING", "Alerts from Trading System", 8); // Append it to an existing Alert List OpsDashboard.updateAlertListAddIndicator("ALERT_LIST_BACKOFFICE", "ALERT_TRADING", "Alerts from Trading"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `addAlertList`

```java
public static int addAlertList(java.lang.String AlertListName, java.lang.String AlertListDesc, com.olf.openjvs.Table AlertList) throws com.olf.openjvs.OException
```

This method will return a created Alert List that will monitor and display any associated Alert Indicators. The AlertListName must be unique. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001300 is required.

**Parameters**
- AlertListName - The unique name for the Alert Indicator list
- AlertListDesc - A text description of the Alert Indicator list
- AlertList - A table containing the Alert Indicators to be monitored

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_AddAlertList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create Alert List\n"); // Create Indicators OpsDashboard.addIndicator("ALERT_ACCOUNTING", "Alerts from Back Office Accounting", 8); OpsDashboard.addIndicator("ALERT_DOCUMENTS", "Alerts from Back Office Documenation", 8); // Create the list of Indicators Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createAlertIndicatorList(pList); pList.addNumRows(2); pList.setString("dsd_indicator_name", 1, "ALERT_ACCOUNTING"); pList.setString("dsd_indicator_label", 1, "Accounting"); pList.setString("dsd_indicator_name", 2, "ALERT_DOCUMENTS"); pList.setString("dsd_indicator_label", 2, "Back Office Documents"); // Create the Alert List to capture Indicators OpsDashboard.addAlertList("ALERT_LIST_BACKOFFICE", "Alert List for Back Office", pList); // Tidy up pList.dispose(); // Create another Indicator OpsDashboard.addIndicator("ALERT_TRADING", "Alerts from Trading System", 8); // Append it to an existing Alert List OpsDashboard.updateAlertListAddIndicator("ALERT_LIST_BACKOFFICE", "ALERT_TRADING", "Alerts from Trading"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateAlertListAddIndicator`

```java
public static int updateAlertListAddIndicator(java.lang.String AlertListName, java.lang.String IndicatorName, java.lang.String IndicatorLabel) throws com.olf.openjvs.OException
```

This method will allow you to add Alert Indicators to an existing Alert Indicator List. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001300 is required.

**Parameters**
- AlertListName - The unique name for the Alert Indicator list
- IndicatorName - The unique name of an Alert Indicator to be added to the list
- IndicatorLabel - A textual label for the Alert Indicator when displayed

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_UpdateAlertListAddIndicator

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create Alert List\n"); // Create Indicators OpsDashboard.addIndicator("ALERT_ACCOUNTING", "Alerts from Back Office Accounting", 8); OpsDashboard.addIndicator("ALERT_DOCUMENTS", "Alerts from Back Office Documentation", 8); // Create the list of Indicators Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createAlertIndicatorList(pList); pList.addNumRows(2); pList.setString("dsd_indicator_name", 1, "ALERT_ACCOUNTING"); pList.setString("dsd_indicator_label", 1, "Accounting"); pList.setString("dsd_indicator_name", 2, "ALERT_DOCUMENTS"); pList.setString("dsd_indicator_label", 2, "Back Office Documents"); // Create the Alert List to capture Indicators OpsDashboard.addAlertList("ALERT_LIST_BACKOFFICE", "Alert List for Back Office", pList); // Tidy up pList.dispose(); // Create another Indicator OpsDashboard.addIndicator("ALERT_TRADING", "Alerts from Trading System", 8); // Append it to an existing Alert List OpsDashboard.updateAlertListAddIndicator("ALERT_LIST_BACKOFFICE", "ALERT_TRADING", "Alerts from Trading"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteAlertList`

```java
public static int deleteAlertList(java.lang.String AlertListName) throws com.olf.openjvs.OException
```

This method will allow you to delete a unique Indicator Alert List based on the supplied name. The Indicator Alert List cannot be deleted if it is configured for use on a Dashboard. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1 SECURITY: Security Privilege 2001301 is required.

**Parameters**
- AlertListName - The unique name for the Indicator Alert List

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_DeleteAlertList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete Alert List\n"); // Delete Alert List OpsDashboard.deleteAlertList("ALERT_LIST_BACKOFFICE"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `createTimezoneLocationList`

```java
public static int createTimezoneLocationList(com.olf.openjvs.Table TimezoneList) throws com.olf.openjvs.OException
```

This method will return a correctly created Timezone List table when passed an empty table. The table returned will contain the two fields shown below: location_name string timezone_id string ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1

**Parameters**
- TimezoneList - An new/empty table that will be correctly configured to hold the TimeZone list

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_CreateTimezoneLocationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Modify the Timezone List\n"); // Create a Timezone List Table pList = Table.tableNew("Timezone List"); OpsDashboard.createTimezoneLocationList(pList); // Populate the List pList.addNumRows(2); pList.setString("location_name", 1, "New York"); pList.setString("timezone_id", 1, "Eastern Standard Time"); pList.setString("location_name", 2, "London"); pList.setString("timezone_id", 2, "GMT Standard Time"); // Now populate the Timezone Locations OpsDashboard.replaceTimezoneLocations(pList); // Tidy Up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `replaceTimezoneLocations`

```java
public static int replaceTimezoneLocations(com.olf.openjvs.Table TimezoneList) throws com.olf.openjvs.OException
```

This method will replace the existing configured Timezone List. ASSOCIATED_GUI_PROCESS: Dashboard Design MINIMUM_SYSTEM_VERSION: V14.1

**Parameters**
- TimezoneList - A populated Timezone List table

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DSD_ReplaceTimezoneLocations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Modify the Timezone List\n"); // Create a Timezone List Table pList = Table.tableNew("Timezone List"); OpsDashboard.createTimezoneLocationList(pList); // Populate the List pList.addNumRows(2); pList.setString("location_name", 1, "New York"); pList.setString("timezone_id", 1, "Eastern Standard Time"); pList.setString("location_name", 2, "London"); pList.setString("timezone_id", 2, "GMT Standard Time"); // Now populate the Timezone Locations OpsDashboard.replaceTimezoneLocations(pList); // Tidy Up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try{ OConsole.oprint("Dashboard Sample Script - Run Dataset by Name [Test Dataset]"); OpsDashboard.runDatasetByName("Test Dataset", DSD_LOGGING_ENUM.DSD_LOGGING_LOW.toInt()); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try{ OConsole.oprint("Dashboard Sample Script - Run Dataset by ID [20001]"); OpsDashboard.runDatasetById(20001, DSD_LOGGING_ENUM.DSD_LOGGING_LOW.toInt()); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add KPI\n"); OpsDashboard.addKpi("FX_GBP", "GBP FX Value", "GBP/USD", 1, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); OpsDashboard.addKpi("FX_EUR", "EUR FX Value", "EUR/USD", 1, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR")); OpsDashboard.addKpi("FX_JPY", "JPY FX Value", "USD/JPY", 1, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "JPY")); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Values\n"); int businessJulianDate = Util.getBusinessDate(); // Update Actual and Target at the same time OpsDashboard.updateKpi("FX_GBP", 1.6230, businessJulianDate, 1.63000, businessJulianDate); // Update Actual Separately OpsDashboard.updateKpiActual("FX_EUR", 1.3100, businessJulianDate); // Update Target Separately OpsDashboard.updateKpiTarget("FX_EUR", 1.3080, businessJulianDate); // Use Rolling Method OpsDashboard.updateKpiActualMovingTarget("FX_JPY", 103.935, businessJulianDate+1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Label\n"); OpsDashboard.updateKpiLabel("FX_GBP", "Store the GBP FX Value", "GBP/USD"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Update KPI Currency\n"); OpsDashboard.updateKpiCurrency("FX_GBP", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete KPI\n"); OpsDashboard.deleteKpi("FX_GBP"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add Scorecard\n"); Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createScorecardKpiList(pList); pList.addNumRows(2); pList.setString("kpi_name", 1, "FX_GBP"); pList.setString("kpi_name", 2, "FX_EUR"); // Create Scorecard OpsDashboard.addScorecard("FX_CURRENCIES", "Currency List", 0, pList); // Now Tidy up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Add KPI to Scorecard\n"); // Add KPI to an existing Scorecard OpsDashboard.updateScorecardAddKpi("FX_CURRENCIES", "FX_JPY"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Replace KPI List for Scorecard\n"); Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createScorecardKpiList(pList); pList.addNumRows(3); pList.setString("kpi_name", 1, "FX_JPY"); pList.setString("kpi_name", 2, "FX_EUR"); pList.setString("kpi_name", 3, "FX_GBP"); // Update Scorecard and replace KPI list / order OpsDashboard.updateScorecardKpiList("FX_CURRENCIES", pList); // Now Tidy up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete Scorecard\n"); // Remove Scorecard OpsDashboard.deleteScorecard("FX_CURRENCIES"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create on of each Indicator Type\n"); // Create one of each Indicator type OpsDashboard.addIndicator("IND_TEST_INTEGER", "Integer Indicator", 2); OpsDashboard.addIndicator("IND_TEST_DATE", "Date Indicator (Julian Date)", 3); OpsDashboard.addIndicator("IND_TEST_BOOLEAN", "Boolean Indicator ", 7); OpsDashboard.addIndicator("IND_TEST_STRING", "String Indicator", 4); OpsDashboard.addIndicator("IND_TEST_DOUBLE", "Double Indicator", 5); OpsDashboard.addIndicator("IND_TEST_CURRENCY", "Currency Indicator", 6); OpsDashboard.addIndicator("IND_TEST_ALERT", "Alert Indicator", 8); OpsDashboard.addIndicator("IND_TEST_TABLE", "Table Indicator", 1); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete Indicator\n"); // Remove an Indicator OpsDashboard.deleteIndicator("IND_TEST_INTEGER"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Set Indicators\n"); // Set an Integer Indicator using the generic API OpsDashboard.setIndicator("IND_TEST_INTEGER", 2, 50, 0.0, "", Util.NULL_TABLE); // Set the Indicator using the appropriate APIs OpsDashboard.setIndicatorInteger("IND_TEST_INTEGER", 100); // Date Indicators takes a Julian Date OpsDashboard.setIndicatorDate("IND_TEST_DATE", Util.getBusinessDate()); // Boolean Indicators take values 0 or 1 OpsDashboard.setIndicatorBoolean("IND_TEST_BOOLEAN", 1); // String Indicators take a simple String OpsDashboard.setIndicatorString("IND_TEST_STRING", "Hello World"); // Double Indicators OpsDashboard.setIndicatorDouble("IND_TEST_DOUBLE", 123.456); // Currency Indicators require the Currency ID and the Value OpsDashboard.setIndicatorCurrency("IND_TEST_CURRENCY", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"), 321.50); // Create an Alert Message OpsDashboard.setIndicatorAlert("IND_TEST_ALERT", 1, "Alert Test - Message"); // Create and populate a table to be passed to the Table Indicator Table pTable = Table.tableNew("Dummy Table"); pTable.addCol("col_id", COL_TYPE_ENUM.COL_INT); pTable.addCol("col_label", COL_TYPE_ENUM.COL_STRING); // Add three rows of data to the Table pTable.addNumRows(3); pTable.setInt( "col_id", 1, 1); pTable.setString("col_label", 1, "one"); pTable.setInt( "col_id", 2, 2); pTable.setString("col_label", 2, "two"); pTable.setInt( "col_id", 3, 3); pTable.setString("col_lable", 3, "three"); // Populate the Table Indicator OpsDashboard.setIndicatorTable("IND_TEST_TABLE", pTable); // Tidy up pTable.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create Alert List\n"); // Create Indicators OpsDashboard.addIndicator("ALERT_ACCOUNTING", "Alerts from Back Office Accounting", 8); OpsDashboard.addIndicator("ALERT_DOCUMENTS", "Alerts from Back Office Documentation", 8); // Create the list of Indicators Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createAlertIndicatorList(pList); pList.addNumRows(2); pList.setString("dsd_indicator_name", 1, "ALERT_ACCOUNTING"); pList.setString("dsd_indicator_label", 1, "Accounting"); pList.setString("dsd_indicator_name", 2, "ALERT_DOCUMENTS"); pList.setString("dsd_indicator_label", 2, "Back Office Documents"); // Create the Alert List to capture Indicators OpsDashboard.addAlertList("ALERT_LIST_BACKOFFICE", "Alert List for Back Office", pList); // Tidy up pList.dispose(); // Create another Indicator OpsDashboard.addIndicator("ALERT_TRADING", "Alerts from Trading System", 8); // Append it to an existing Alert List OpsDashboard.updateAlertListAddIndicator("ALERT_LIST_BACKOFFICE", "ALERT_TRADING", "Alerts from Trading"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Create Alert List\n"); // Create Indicators OpsDashboard.addIndicator("ALERT_ACCOUNTING", "Alerts from Back Office Accounting", 8); OpsDashboard.addIndicator("ALERT_DOCUMENTS", "Alerts from Back Office Documenation", 8); // Create the list of Indicators Table pList = Table.tableNew("List"); // Create List of KPIs OpsDashboard.createAlertIndicatorList(pList); pList.addNumRows(2); pList.setString("dsd_indicator_name", 1, "ALERT_ACCOUNTING"); pList.setString("dsd_indicator_label", 1, "Accounting"); pList.setString("dsd_indicator_name", 2, "ALERT_DOCUMENTS"); pList.setString("dsd_indicator_label", 2, "Back Office Documents"); // Create the Alert List to capture Indicators OpsDashboard.addAlertList("ALERT_LIST_BACKOFFICE", "Alert List for Back Office", pList); // Tidy up pList.dispose(); // Create another Indicator OpsDashboard.addIndicator("ALERT_TRADING", "Alerts from Trading System", 8); // Append it to an existing Alert List OpsDashboard.updateAlertListAddIndicator("ALERT_LIST_BACKOFFICE", "ALERT_TRADING", "Alerts from Trading"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Delete Alert List\n"); // Delete Alert List OpsDashboard.deleteAlertList("ALERT_LIST_BACKOFFICE"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Dashboard Sample Script - Modify the Timezone List\n"); // Create a Timezone List Table pList = Table.tableNew("Timezone List"); OpsDashboard.createTimezoneLocationList(pList); // Populate the List pList.addNumRows(2); pList.setString("location_name", 1, "New York"); pList.setString("timezone_id", 1, "Eastern Standard Time"); pList.setString("location_name", 2, "London"); pList.setString("timezone_id", 2, "GMT Standard Time"); // Now populate the Timezone Locations OpsDashboard.replaceTimezoneLocations(pList); // Tidy Up pList.dispose(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

## Provenance

Embedded pages: `OpsDashboard.html`, `OpsDashboard_1.html`
