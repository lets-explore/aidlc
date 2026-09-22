# ReportBuilder

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ReportBuilder extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for running reports created by OpenLink's Report Builder

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ReportBuilder wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `getAllParameters`

```java
public com.olf.openjvs.Table getAllParameters() throws com.olf.openjvs.OException
```

Returns a table with the parameters that are defined for the report and their values. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V102

**Returns:** Returns a table with the parameters that are defined for the report and their values.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrGetReportParametersForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `getParameter`

```java
public java.lang.String getParameter(java.lang.String dataSourceName, java.lang.String parameterName) throws com.olf.openjvs.OException
```

Returns the value of the report parameter for the specified data source with the specified name. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- dataSourceName - The name of the data source this parameter applies to.
- parameterName - The parameter's name.

**Returns:** The specified parameter's value.

**Throws**
- com.olf.openjvs.OException - OException if the parameter specified does not exist.

**AvsFunction:** DxrGetParameterValueForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `setParameter`

```java
public int setParameter(java.lang.String dataSourceName, java.lang.String parameterName, java.lang.String parameterValue) throws com.olf.openjvs.OException
```

Sets the value of the parameter for the specified data source with the specified name. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- dataSourceName - The name of the data source this parameter pertains to.
- parameterName - The parameter's name.
- parameterValue - The value to be set on the parameter.

**Returns:** For success OLF_RETURN_SUCCEED. For failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the specified parameter does not exist.

**AvsFunction:** DxrSetParameterValue

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `setOutputTable`

```java
public void setOutputTable(com.olf.openjvs.Table outputTbl) throws com.olf.openjvs.OException
```

Supplies a table to be populated with the report data. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- outputTbl - An empty table that will be populated with the report data.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrSetOutputTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `runReport`

```java
public int runReport() throws com.olf.openjvs.OException
```

Runs the report. MINIMUM_SYSTEM_VERSION: V102

**Returns:** For success OLF_RETURN_SUCCEED. For failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run.

**AvsFunction:** DxrRunReport

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `runReportOutput`

```java
public int runReportOutput(java.lang.String OutputName) throws com.olf.openjvs.OException
```

Runs the report. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- OutputName - The name of the report output to run.

**Returns:** For success OLF_RETURN_SUCCEED. For failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run.

**AvsFunction:** DxrRunReportOutput

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1A implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); rb.runReportOutput("CSV"); rb.dispose(); } }

### `setOverrideDataSourceData`

```java
public int setOverrideDataSourceData(java.lang.String pDataSourceName, com.olf.openjvs.Table pDataSrcDataTbl, boolean TakeOwnership) throws com.olf.openjvs.OException
```

Supplies a table of data tha should be used for the data for the specified data source instead of what is specified in the report. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pDataSourceName - Name of the data source whose data is to be supplied.
- pDataSrcDataTbl - A table with the data to be used for the data source.
- TakeOwnership - If true the Report builder will destroy the table when the report is done. If false the user will destroy the table.

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - If the data source does not exist, or it is a primary query table or a secondary database table OException will be thrown.

**AvsFunction:** DxrSetOverrideDataSourceData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOverrideDataSource implements IScript { public void execute(IContainerContext context) throws OException { Table processGroupList = Table.tableNew(); String what = "*"; String from = "acs_process_grp"; String where = "acs_region_id != 1"; //only non-global region DBaseTable.loadFromDbWithSQL(processGroupList, what, from, where); ReportBuilder rb = ReportBuilder.createNew("TableSnapshot Input Test"); //table_snapshot_output_test rb.setOverrideDataSourceData("table_snapshot_output_test", processGroupList, true); processGroupList.Dispose(); rb.runReport(); rb.dispose(); } }

### `getAllOutputProperties`

```java
public com.olf.openjvs.Table getAllOutputProperties() throws com.olf.openjvs.OException
```

Returns a table with the output properties for all the outputs defined in the report. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Returns:** On success, a table with the output properties for all the outputs defined in the report. On failure NULL.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrGetAllOutputProperties

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertiesTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); Table propsTbl = rb.getAllOutputProperties(); propsTbl.viewTable(); //see all the parameters in the report propsTbl.destroy(); rb.dispose(); } }

### `getOutputProperty`

```java
public java.lang.String getOutputProperty(java.lang.String pOutputName, java.lang.String pPropertyName) throws com.olf.openjvs.OException
```

This method retrieves the value of the specified output property for the pecified output. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pOutputName - The name of the output whose property is to be retrieved.
- pPropertyName - The name of the property to be retrieved

**Returns:** Tthe value of the specified output property for the pecified output.

**Throws**
- com.olf.openjvs.OException - OException if the output name or property name does not exist.

**AvsFunction:** DxrGetOutputPropertyForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); String title = rb.getOutputProperty("Default", "Report title"); rb.setOutputProperty("Default", "Report title", title + "XYZ"); rb.setReportOutput("Default"); rb.runReport(); rb.dispose(); } }

### `setOutputProperty`

```java
public int setOutputProperty(java.lang.String pOutputName, java.lang.String pPropertyName, java.lang.String pPropertyValue) throws com.olf.openjvs.OException
```

Sets the value of an output property ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pOutputName - The name of the output whose property is to be set.
- pPropertyName - The name of the property to be set.
- pPropertyValue - The value to set in the property.

**Returns:** On success, OLF_RETURN_SUCCEED. On failure, OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the output name or property does not exist

**AvsFunction:** DxrSetOutputProperty

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); String title = rb.getOutputProperty("Default", "Report title"); rb.setOutputProperty("Default", "Report title", title + "XYZ"); rb.setReportOutput("Default"); rb.runReport(); rb.dispose(); } }

### `setReportOutput`

```java
public int setReportOutput(java.lang.String ReportOutputName) throws com.olf.openjvs.OException
```

Set the report output to use when generating the report ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- ReportOutputName - The name of the output that should be used when generating the report.

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException if the output name specified does not exist.

**AvsFunction:** DxrSetReportOutputByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"; String title = rb.getOutputProperty("Default", "Report title"); rb.setOutputProperty("Default", "Report title", title + "XYZ"); rb.setReportOutput("Default"); rb.runReport(); rb.dispose(); } }

### `disablePrompting`

```java
public int disablePrompting() throws com.olf.openjvs.OException
```

Disables prompting the user for parameter values MINIMUM_SYSTEM_VERSION: V11

**Returns:** OLF_RETURN_SUCCEED on sucess, OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException for an invalid report object

**AvsFunction:** DxrDisableReportPrompting

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderParamTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); rb.disablePrompting(); rb.runReport(); rb.dispose(); } }

### `createRunTimeOutput`

```java
public int createRunTimeOutput(java.lang.String pOutputType) throws com.olf.openjvs.OException
```

This method modifies the run-time report definition held by the Report Builder object by deleting all existing outputs and adding a new output of the type specified. The output types supported are: "CSV", "XML", "Flat", "Excel", "HTML", PDF", "Crystal Reports" and "Table Snapshot". ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pOutputType - The type of output to be added (ex: "PDF")

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException if the output type specified is not supported.

**AvsFunction:** DxrCreateRunTimeOutput

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); Table propsTbl = rb.getAllOutputProperties(); propsTbl.viewTable(); //see all the parameters in the report propsTbl.destroy(); rb.createRunTimeOutput("CSV"); propsTbl = rb.getAllOutputProperties(); propsTbl.viewTable(); //see all the parameters in the report propsTbl.destroy(); rb.runReport(); rb.dispose(); } }

### `setMobileDefaults`

```java
public int setMobileDefaults() throws com.olf.openjvs.OException
```

This function modifies the report output properties to conform with a mobile * device. MINIMUM_SYSTEM_VERSION: V11

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report output could not be modified.

**AvsFunction:** DxrSetMobileDefaults

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderSetMobileDefaults implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("GridTest"); rb.createRunTimeOutput("PDF"); rb.setMobileDefaults(); rb.setParameter("ALL", "DISPLAY_REPORT_OUTPUT", "YES"); rb.runReport(); rb.dispose(); } }

### `addEmailPropertiesToOutput`

```java
public int addEmailPropertiesToOutput(java.lang.String pOutputName) throws com.olf.openjvs.OException
```

This method will add the email properties to an output that was not set up for email. The properties will have their default values. The properties are: Email - TO List Email - CC List Email - Subject Line Email - Message Body Email - Send As Owner Email - Send Certified Email - Send Using Service ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pOutputName - The name of the output to add the email properties to.

**Returns:** On success OLF_RETURN_SUCCESS. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the output specified does not exist.

**AvsFunction:** DxrAddEmailPropertiesToOutput

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderAddEmailPropertiesToOutput implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("GridTest"); rb.createRunTimeOutput("PDF"); rb.addEmailPropertiesToOutput("Default"); rb.setMobileDefaults(); rb.setOutputProperty("Default", "Deliver report via email", "1"); //Yes, with attachment rb.setOutputProperty("Default", "Email - TO List", "trader1@xyz.com"); rb.runReport(); rb.dispose(); } }

### `setRunInBackground`

```java
public int setRunInBackground(boolean Flag) throws com.olf.openjvs.OException
```

Set the run in background flag. If TRUE, the the report will be run no-wait (fire and forget), otherwise we will wait for the report to complete. MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- Flag - If TRUE Report Builder will not wait for the report to complete. If FALSE wait for the report to complete.

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrSetRunInBackground

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderBackgroundTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); rb.setRunInBackground(true); rb.runReport(); rb.dispose(); } }

### `setCollectReportMetrics`

```java
public int setCollectReportMetrics(boolean Flag) throws com.olf.openjvs.OException
```

Set the run in collect metrics flag. If TRUE, metrics will be collected. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- Flag - If TRUE Report Builder report metrics will be collected.

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrSetCollectReportMetrics

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderBackgroundTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); rb.setCollectReportMetrics(true); rb.runReport(); rb.dispose(); } }

### `getReportLogId`

```java
public int getReportLogId() throws com.olf.openjvs.OException
```

Returns the Report Log ID. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V18.0

**Returns:** For success OLF_RETURN_SUCCEED. For failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - The report log id.

**AvsFunction:** DxrGetReportLogId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); rb.runReport(); int ReportLogId = rb.getReportLogId(); rb.dispose(); } }

### `createNew`

```java
public static ReportBuilder createNew(java.lang.String reportName) throws com.olf.openjvs.OException
```

Creates a ReportBuilder object for the specified report ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- reportName - The name of a Report Builder report definition.

**Returns:** On success a ReportBuilder object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified report does not exist; the user does not have execute permission for the report; Report Builder is not licensed.

**AvsFunction:** DxrCreateReportBuilderObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `destroy`

```java
public static void destroy( ReportBuilder Rbo_jvsgiveupownership)
```

Destroys a ReportBuilder object ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- Rbo_jvsgiveupownership -

**AvsFunction:** DxrDestroyReportBuilderObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `runReport`

```java
public static int runReport(java.lang.String ReportName) throws com.olf.openjvs.OException
```

Runs a Report Builder report without creating an object. MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- ReportName - The name of the report to run.

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run. The user needs a license for Report Builder and execute permission for the report.

**AvsFunction:** DxrRunDefinitionByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }

### `getReportListForUser`

```java
public static com.olf.openjvs.Table getReportListForUser() throws com.olf.openjvs.OException
```

Returns a table with the reports that are authorized and the user has execute permission for. MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table with the reports that are authorized and the user has execute permission for. The table columns are dxr_definition_id, dxr_definition_name, dxr_report_group_name and dxr_definition_desc.

**Throws**
- com.olf.openjvs.OException - OException if a database error occurs.

**AvsFunction:** DxrDefinitionListForUserScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderGetReportListForUser implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl = ReportBuilder.getReportListForUser(); reportTbl.viewTable(); //see all the reports the user can access reportTbl.destroy(); } }

### `getReportOutputNames`

```java
public static com.olf.openjvs.Table getReportOutputNames(java.lang.String ReportName) throws com.olf.openjvs.OException
```

This method returns a table with the output types supported by the report specified. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- ReportName - The name of the report that the ouput types should be returned for.

**Returns:** A table with the output types supported by the report specified. The table columns are "id" and "type".

**Throws**
- com.olf.openjvs.OException - OException on a database error, if the report does not exist or the user does not have permission to execute the report.

**AvsFunction:** DxrGetReportOutputNamesForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderGetReportOutputTypes implements IScript { public void execute(IContainerContext context) throws OException { Table typesTbl = ReportBuilder.getReportOutputNames("Portfolio Test"); typesTbl.viewTable(); //see all the report output types typesTbl.destroy(); } }

### `runReport`

```java
public static int runReport(int dxr_definition_id) throws com.olf.openjvs.OException
```

Runs a Report Builder report without creating an object. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- dxr_definition_id - The definition ID of the report to run.

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run. The user needs a license for Report Builder and execute permission for the report.

**AvsFunction:** DxrRunDefinitionById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { int reportId = 20001; ReportBuilder.runReport(reportId); // run unmodified report } }

### `runReport`

```java
public static int runReport(int dxr_definition_id, java.lang.String OutputName) throws com.olf.openjvs.OException
```

Runs a Report Builder report and specify which output to use whengenerating the report. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- dxr_definition_id - The report definition ID
- OutputName - The output name.

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrRunDefinitionByIdWithOutputName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { int reportId = 20001; ReportBuilder.runReport(reportId, "PDF1"); // run unmodified report } }

### `runReport`

```java
public static int runReport(java.lang.String ReportName, java.lang.String OutputName) throws com.olf.openjvs.OException
```

Runs a Report Builder report and specify which output to use when generating the report. ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- ReportName - The name of the report to run.
- OutputName - The name of the output to use when generating the report.

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run. The user needs a license for Report Builder and execute permission for the report.

**AvsFunction:** DxrRunDefinitionByNameWithOutputName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder.runReport("Portfolio Test2", "PDF3"); // run unmodified report } }

### `createNew`

```java
public static ReportBuilder createNew(int dxr_definition_id) throws com.olf.openjvs.OException
```

Creates a ReportBuilder object for the specified report ASSOCIATED_GUI_PROCESS: Report Builder MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- dxr_definition_id - The ID of a Report Builder report definition.

**Returns:** On success a ReportBuilder object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified report does not exist; the user does not have execute permission for the report; Report Builder is not licensed.

**AvsFunction:** DxrCreateReportBuilderObjectById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew(20123); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); } }

### `createPdfFromTable`

```java
public static int createPdfFromTable(com.olf.openjvs.Table pTable, java.lang.String FileName, java.lang.String Properties) throws com.olf.openjvs.OException
```

Converts a memory table to a PDF document. PREREQUISITES: A Report Builder license. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTable - THe table to be converted
- FileName - The name of the PDF file to create
- Properties - Properties to use during the conversion- may be NULL

**Returns:** OLF_RETURN_SUCCEED on success, OLF_RETURN_APP_FAILURE on failure.

**Throws**
- com.olf.openjvs.OException - OException if the table can't be converted to a PDF document or the user does not have a Report Builder license.

**AvsFunction:** DxrCreatePdfFromTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreatePdfFromTable implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); String properties = "ColumnTitleRowColor=WhiteSmoke;OddRowColor=AliceBlue;GroupTotalRowColor=HoneyDew;" + "TotalRowColor=LavenderBlush;GridColor=Gainsboro;FooterRight=\"Page <0>\";GridConfiguration"; rb.createPdfFromTable(reportData, "C:\\tmp\\ReportBuilderCreatePdfFromTable.pdf", properties); reportData.destroy(); rb.dispose(); } }

### `getReportListWithOutputsForUser`

```java
public static com.olf.openjvs.Table getReportListWithOutputsForUser() throws com.olf.openjvs.OException
```

Returns a table with the reports that are authorized and the user has execute permission for. The table includes a row for each output. MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table with the reports that are authorized and the user has execute permission for. The table columns are dxr_definition_id, dxr_definition_name, dxr_report_group_name, dxr_definition_desc, OutputID, OutputName, OutputType, DefaultFlag, DisplayInViewer, DeliverViaEmail and EmailTo .

**Throws**
- com.olf.openjvs.OException - OException if a database error occurs.

**AvsFunction:** DxrDefinitionListForUserWithOutputsScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderGetReportListForUser implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl = ReportBuilder.getReportListWithOutputsForUser(); reportTbl.viewTable(); //see all the reports the user can access reportTbl.destroy(); } }

### `createMessageTable`

```java
public static com.olf.openjvs.Table createMessageTable() throws com.olf.openjvs.OException
```

Creates an empty table for use with the generateMessage method. MINIMUM_SYSTEM_VERSION: V16.1

**Returns:** A table for use with the generateMessage method.

**Throws**
- com.olf.openjvs.OException - OException if a database error occurs.

**AvsFunction:** DxrCreateEcomMessageTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class innovationDayWarGames implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n\n"); OConsole.oprint("Generate War Games Messages\n"); // Create Message Subject String messageSubject = "WAR-GAMES"; // Create Message Table Table messageTable = ReportBuilder.createMessageTable(); // Create the Message Data messageTable.setInt( "report_run_id", 1, 0); messageTable.setInt( "report_id", 1, 0); messageTable.setString("report_name", 1, "Direct Update"); messageTable.setInt( "report_delivery", 1, 0); messageTable.setInt( "report_row_count", 1, 1); messageTable.setString("report_filename", 1, " "); messageTable.setInt( "report_viewer_action", 1, 0); // Create a Message Data Table Table messageData = Table.tableNew("Message Data"); messageData.addCols("S(text_col)"); messageData.addRow(); messageTable.setTable( "report_data_table", 1, messageData); messageData.setString("text_col", 1, "Good"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "morning"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "everyone"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, " "); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "Shall"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "we"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "play"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "a"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "game ?"); ReportBuilder.generateMessage(messageSubject, messageTable); // messageTable.viewTable(); messageTable.dispose(); } }

### `generateMessage`

```java
public static int generateMessage(java.lang.String Subject, com.olf.openjvs.Table DataTable) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createTableFromWorkbook`

```java
public static int createTableFromWorkbook(com.olf.openjvs.Table pData, java.lang.String pProperties) throws com.olf.openjvs.OException
```

Populates an empty table with workbook data. MINIMUM_SYSTEM_VERSION: V17.0

**Parameters**
- pData - An empty table that will be populated with the contents of the workbook.
- pProperties - A string containg key value pairs that contain the details on the workbook, worksheet, and data rectangle to be retrieved. The key value pairs are in the form of: {key}={value};{key}={value};... The value can be enclosed in double quotes if needed, and each key value pair has a semicolon at the end. The supported keys are: WorkbookName- (required) The value is the path name of the workbook whose contents will be used to populate the table. WorksheetName- (required) The name of the workshet containing the data to use when populating the table. Table- (optional) This optional property specifies the name of the table in the worksheet that contains the data to use when populating the table. If a table is specified, the heaeder row, starting data cell and ending data cell values will be set using the table's properties. HeaderRow- (optional) The row number that has the column titles. If it is not specified, and a table is also not specified, it defaults to 1. StartDataCell- (optional) The cell name of the upper left corner of the data rectangle that should be used to populate the table. If it is not specified, and a table is also not specified, it defaults to A1 EndDataCell- (optional) The cell name of the bottom right corner of the data rectangle that should be used to populate the table. If it is not specified, and a table is also not specified, it defaults to "" (the last cell).

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateTableFromWorkbookForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class getWorkbookData implements IScript { public void execute(IContainerContext context) throws OException { Table dataTable = new Table("workbook data"); ReportBuilder.createTableFromWorkbook(dataTable, "WorkbookName=c:\\tmp\\testInput.xlsx;WorksheetName=Sheet1;HeaderRow=1;StartDataCell=A1"); dataTable.viewTable(); dataTable.dispose(); } }

### `createWorkbookFromTable`

```java
public static int createWorkbookFromTable(com.olf.openjvs.Table pData, java.lang.String pProperties) throws com.olf.openjvs.OException
```

Populates a workbook with data from a table. MINIMUM_SYSTEM_VERSION: V17.0

**Parameters**
- pData - An table that will be used to populate the workbook.
- pProperties - A string containing key value pairs that contain the details on the workbook, worksheet, and data rectangle to be created. The key value pairs are in the form of: {key}={value};{key}={value};... The value can be enclosed in double quotes if needed, and each key value pair has a semicolon at the end. The supported keys are: WorkbookName- (required) The value is the path name of the workbook to be populated from the table. WorksheetName- (required) The name of the workshet that will containn the data from the table. OverWriteFile- (required) "Append" or "Yes" or "No". StartingCell- (required) The default value is "A1". OutputColumnTitles- (required) "Yes" or "No". WorkbookTemplate- (optional) path to a template file to use when creating the workbook. WorksheetAction- (required) "Replace Sheet" or "Merge Into Sheet" or "Append To Sheet". Table- (optional) This optional property specifies the name of a table that should be created from the data rectangle. WorkbookFileType- (optional) "Excel2007" (xlsx) or "Excel2003" (xls). See the workbook output properties document for others.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateWorkbookFromTableForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class createWorkbook implements IScript { public void execute(IContainerContext context) throws OException { Table currencyList = Table.tableNew(); String what = "*"; String from = "currency"; String where = "id_number >= 0"; DBaseTable.loadFromDbWithSQL(currencyList, what, from, where); currencyList.viewTable(); ReportBuilder.createWorkbookFromTable(currencyList, "WorkbookName=c:\\tmp\\testOutput.xlsx;WorksheetName=Sheet1;OverWriteFile=YES;StartingCell=A1;OutputColumnTitles=Yes;WorksheetAction=Replace;Style=Blue;GridLines=On;"); currencyList.dispose(); } }

### `createJsonFileFromTable`

```java
public static int createJsonFileFromTable(com.olf.openjvs.Table pData, java.lang.String fileName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createJsonFileFromTable`

```java
public static int createJsonFileFromTable(com.olf.openjvs.Table pData, java.lang.String fileName, java.lang.String pProperties) throws com.olf.openjvs.OException
```

Creates a JSON file from a table. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- pData - An table that will be coverted to JSON.
- fileName - The name of the JSON file to be created.
- pProperties - An optional string containing key value pairs that contain the properties for the JSON file to be created. The key value pairs are in the form of: {key}={value};{key}={value};... The value can be enclosed in double quotes if needed, and each key value pair has a semicolon at the end. The supported keys are: OverWriteFile- (optional) "Yes" or "No", "No" is assumed. TableName- (optional) The name to give to the array of rows. If the name is "null" no object with a name will be created for the top level table. TimeZone- (optional) "None", "Local", "UTC" or "UTC-ms", "None" is assumed. None="2006-06-05T12:21:20" ISO Local="2006-06-05T12:21:20-04:00" ISO UTC="2006-06-05T12:21:20Z" ISO UTC-ms="2006-06-05T12:21:20.000Z" NotArray- (optional) A comma separated list of table names that should be converted to a non-array object if they have less than 2 rows.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateJsonFileFromTableForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJson implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = new Table("Data"); dataTbl.addCol("int", COL_TYPE_ENUM.COL_INT); dataTbl.addCol("long", COL_TYPE_ENUM.COL_INT64); dataTbl.addCol("double", COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol("string", COL_TYPE_ENUM.COL_STRING); dataTbl.addCol("dtm", COL_TYPE_ENUM.COL_DATE_TIME); dataTbl.addRow(); dataTbl.setInt("int", 1, 1234); dataTbl.setInt64("long", 1, 123456789); dataTbl.setDouble("double", 1, 1234.5678); dataTbl.setString("string", 1, "Hello World"); dataTbl.setDateTimeByParts("dtm", 1, OCalendar.today(), 123); Table subTbl = dataTbl.copyTable(); dataTbl.addCol("SubTable", COL_TYPE_ENUM.COL_TABLE); dataTbl.setTable("SubTable", 1, subTbl); dataTbl.viewTable(); ReportBuilder.createJsonFileFromTable(dataTbl, "c:\\tmp\\RbJsonTest.json", "OverWriteFile=Yes; TableName=MainTable"); ReportBuilder.createJsonFileFromTable(dataTbl, "c:\\tmp\\RbJsonTest2.json"); dataTbl.dispose(); } } JSON output { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00" } ] } ] }

### `createJsonStringFromTable`

```java
public static java.lang.String createJsonStringFromTable(com.olf.openjvs.Table pData) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createJsonStringFromTable`

```java
public static java.lang.String createJsonStringFromTable(com.olf.openjvs.Table pData, java.lang.String pProperties) throws com.olf.openjvs.OException
```

Returns a JSON string from a table. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- pData - An table that will be coverted to JSON.
- pProperties - A optional string containing key value pairs that contain the properties for the JSON file to be created. The key value pairs are in the form of: {key}={value};{key}={value};... The value can be enclosed in double quotes if needed, and each key value pair has a semicolon at the end. The supported keys are: TableName- (optional) The name to give to the array of rows. If the name is "null" no object with a name will be created for the top level table. TimeZone- (optional) "None", "Local", "UTC" or "UTC-ms", "None" is assumed. None="2006-06-05T12:21:20" ISO Local="2006-06-05T12:21:20-04:00" ISO UTC="2006-06-05T12:21:20Z" ISO UTC-ms="2006-06-05T12:21:20.000Z" NotArray- (optional) A comma separated list of table names that should be converted to a non-array object if they have less than 2 rows.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateJsonStringFromTableForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJsonStringFromTable implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = new Table("Data"); dataTbl.addCol("int", COL_TYPE_ENUM.COL_INT); dataTbl.addCol("long", COL_TYPE_ENUM.COL_INT64); dataTbl.addCol("double", COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol("string", COL_TYPE_ENUM.COL_STRING); dataTbl.addCol("dtm", COL_TYPE_ENUM.COL_DATE_TIME); dataTbl.addRow(); dataTbl.setInt("int", 1, 1234); dataTbl.setInt64("long", 1, 123456789); dataTbl.setDouble("double", 1, 1234.5678); dataTbl.setString("string", 1, "Hello World"); dataTbl.setDateTimeByParts("dtm", 1, OCalendar.today(), 123); Table subTbl = dataTbl.copyTable(); dataTbl.addCol("SubTable", COL_TYPE_ENUM.COL_TABLE); dataTbl.setTable("SubTable", 1, subTbl); dataTbl.viewTable(); String jsonString = ReportBuilder.createJsonStringFromTable(dataTbl, "TableName=MainTable"); OConsole.oprint("\n"+jsonString+"\n"); jsonString = ReportBuilder.createJsonStringFromTable(dataTbl); OConsole.oprint("\n"+jsonString+"\n"); dataTbl.dispose(); } } JSON output { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00" } ] } ] }

### `createTableFromJsonFile`

```java
public static com.olf.openjvs.Table createTableFromJsonFile(java.lang.String fileName) throws com.olf.openjvs.OException
```

Creates a table from a JSON file. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- fileName - The name of the JSON file to create the table from.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateTableFromJsonFileForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJson implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = ReportBuilder.createTableFromJsonFile("c:\\tmp\\RbJsonTest.json"); dataTbl.viewTable(); dataTbl.dispose(); } } JSON input { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "boolean": false, "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "boolean": true } ] } ] }

### `createTableFromJsonFile`

```java
public static com.olf.openjvs.Table createTableFromJsonFile(java.lang.String fileName, java.lang.String properties) throws com.olf.openjvs.OException
```

Creates a table from a JSON file. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- fileName - The name of the JSON file to create the table from.
- properties - "ColumnTypeSchema"- optional, "Yes" or "No". supply column type metadata.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateTableFromJsonFileWithPropertiesForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJson implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = ReportBuilder.createTableFromJsonFile("c:\\tmp\\RbJsonTest.json"); dataTbl.viewTable(); dataTbl.dispose(); } } JSON input { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "boolean": false, "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "boolean": true } ] } ] }

### `createTableFromJsonString`

```java
public static com.olf.openjvs.Table createTableFromJsonString(java.lang.String jsonString) throws com.olf.openjvs.OException
```

Creates a table from a JSON string. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- jsonString - A string containing JSON.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateTableFromJsonStringForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateTableFromJsonString implements IScript { public void execute(IContainerContext context) throws OException { String jsonString = "{"+ " \"MainTable\": ["+ " {"+ " \"int\": 1234,"+ " \"long\": 123456789,"+ " \"double\": 1234.5678,"+ " \"string\": \"Hello World\","+ " \"dtm\": \"2004-02-06T00:02:03-05:00\","+ " \"boolean\": false,"+ " \"SubTable\": ["+ " {"+ " \"int\": 1234,"+ " \"long\": 123456789,"+ " \"double\": 1234.5678,"+ " \"string\": \"Hello World\","+ " \"dtm\": \"2004-02-06T00:02:03-05:00\","+ " \"boolean\": true"+ " }"+ " ]"+ " }"+ " ]"+ "}"; Table dataTbl = ReportBuilder.createTableFromJsonString(jsonString); dataTbl.viewTable(); dataTbl.dispose(); } }

### `createTableFromJsonString`

```java
public static com.olf.openjvs.Table createTableFromJsonString(java.lang.String jsonString, java.lang.String properties) throws com.olf.openjvs.OException
```

Creates a table from a JSON string. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- jsonString - A string containing JSON.
- properties - "ColumnTypeSchema"- optional, "Yes" or "No". supply column type metadata.

**Returns:** OLF_RETURN_SUCCEED.

**Throws**
- com.olf.openjvs.OException - OException if an error occurs.

**AvsFunction:** DxrCreateTableFromJsonStringWithPropertiesForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateTableFromJsonString implements IScript { public void execute(IContainerContext context) throws OException { String jsonString = "{"+ " \"MainTable\": ["+ " {"+ " \"int\": 1234,"+ " \"long\": 123456789,"+ " \"double\": 1234.5678,"+ " \"string\": \"Hello World\","+ " \"dtm\": \"2004-02-06T00:02:03-05:00\","+ " \"boolean\": false,"+ " \"SubTable\": ["+ " {"+ " \"int\": 1234,"+ " \"long\": 123456789,"+ " \"double\": 1234.5678,"+ " \"string\": \"Hello World\","+ " \"dtm\": \"2004-02-06T00:02:03-05:00\","+ " \"boolean\": true"+ " }"+ " ]"+ " }"+ " ]"+ "}"; Table dataTbl = ReportBuilder.createTableFromJsonString(jsonString); dataTbl.viewTable(); dataTbl.dispose(); } }

### `runPlan`

```java
public static int runPlan(java.lang.String PlanName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runPlan`

```java
public static int runPlan(int dxr_plan_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createTableFromSnapshot`

```java
public static com.olf.openjvs.Table createTableFromSnapshot(java.lang.String SnapshotName) throws com.olf.openjvs.OException
```

Converts the contents of a file containing a Snapshot or a Packed Table into a memory table. MINIMUM_SYSTEM_VERSION: V25

**Returns:** On success, the table from the snapshot. On failure OException is thrown.

**Throws**
- com.olf.openjvs.OException - OExeception - if the file did not contain a valid Snapshot or Packed Table.

**AvsFunction:** DxrCreateTableFromSnapshotForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SnapshotFileTest implements IScript { public void execute(IContainerContext context) throws OException { Table pTable = null; try { pTable = ReportBuilder.createTableFromSnapshot("C:\\tmp\\test.tss"); } catch(OException oex) { OConsole.oprint("WARN: Unable to convert Snapshot to Table [" + oex.getMessage() + "]\n"); } pTable.viewTable(); } }

### `createSnapshotFromTable`

```java
public static int createSnapshotFromTable(com.olf.openjvs.Table pTable, java.lang.String SnapshotName, boolean OverWriteFile) throws com.olf.openjvs.OException
```

Converts the contents of memory Table to a Snapshot file. MINIMUM_SYSTEM_VERSION: V25

**Returns:** On success, a file with the Table Snapshot has been created. On failure OException is thrown.

**Throws**
- com.olf.openjvs.OException - OExeception - a file with the Snapshot could not be created.

**AvsFunction:** DxrCreateSnapshotFromTableForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SnapshotFileTest implements IScript { public void execute(IContainerContext context) throws OException { Table pTable = Table.tableNew(); DBase.runSql("select * from currency"); DBase.createTableOfQueryResults(pTable); try { ReportBuilder.createSnapshotFromTable(pTable, "C:\\tmp\\test.tss", true); } catch(OException oex) { OConsole.oprint("WARN: Unable to convert Snapshot to Table [" + oex.getMessage() + "]\n"); } pTable.destroy(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); ReportBuilder.runReport("Portfolio Test2"); // run unmodified report } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1A implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); Table paramsTbl = rb.getAllParameters(); rb.runReportOutput("CSV"); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOverrideDataSource implements IScript { public void execute(IContainerContext context) throws OException { Table processGroupList = Table.tableNew(); String what = "*"; String from = "acs_process_grp"; String where = "acs_region_id != 1"; //only non-global region DBaseTable.loadFromDbWithSQL(processGroupList, what, from, where); ReportBuilder rb = ReportBuilder.createNew("TableSnapshot Input Test"); //table_snapshot_output_test rb.setOverrideDataSourceData("table_snapshot_output_test", processGroupList, true); processGroupList.Dispose(); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertiesTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); Table propsTbl = rb.getAllOutputProperties(); propsTbl.viewTable(); //see all the parameters in the report propsTbl.destroy(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); String title = rb.getOutputProperty("Default", "Report title"); rb.setOutputProperty("Default", "Report title", title + "XYZ"); rb.setReportOutput("Default"); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"; String title = rb.getOutputProperty("Default", "Report title"); rb.setOutputProperty("Default", "Report title", title + "XYZ"); rb.setReportOutput("Default"); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderParamTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); rb.disablePrompting(); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderOutputPropertyChange implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); Table propsTbl = rb.getAllOutputProperties(); propsTbl.viewTable(); //see all the parameters in the report propsTbl.destroy(); rb.createRunTimeOutput("CSV"); propsTbl = rb.getAllOutputProperties(); propsTbl.viewTable(); //see all the parameters in the report propsTbl.destroy(); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderSetMobileDefaults implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("GridTest"); rb.createRunTimeOutput("PDF"); rb.setMobileDefaults(); rb.setParameter("ALL", "DISPLAY_REPORT_OUTPUT", "YES"); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderAddEmailPropertiesToOutput implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("GridTest"); rb.createRunTimeOutput("PDF"); rb.addEmailPropertiesToOutput("Default"); rb.setMobileDefaults(); rb.setOutputProperty("Default", "Deliver report via email", "1"); //Yes, with attachment rb.setOutputProperty("Default", "Email - TO List", "trader1@xyz.com"); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderBackgroundTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); rb.setRunInBackground(true); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderBackgroundTest implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); rb.setCollectReportMetrics(true); rb.runReport(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("Portfolio Test"); rb.runReport(); int ReportLogId = rb.getReportLogId(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderGetReportListForUser implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl = ReportBuilder.getReportListForUser(); reportTbl.viewTable(); //see all the reports the user can access reportTbl.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderGetReportOutputTypes implements IScript { public void execute(IContainerContext context) throws OException { Table typesTbl = ReportBuilder.getReportOutputNames("Portfolio Test"); typesTbl.viewTable(); //see all the report output types typesTbl.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { int reportId = 20001; ReportBuilder.runReport(reportId); // run unmodified report } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { int reportId = 20001; ReportBuilder.runReport(reportId, "PDF1"); // run unmodified report } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder.runReport("Portfolio Test2", "PDF3"); // run unmodified report } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderTest1 implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew(20123); Table paramsTbl = rb.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); String queryName = rb.getParameter("ALL", "QUERY_NAME"); if(!queryName.equals("FX Portfolios")) rb.setParameter("ALL", "QUERY_NAME", "FX Portfolios"); //run report with this query Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); reportData.viewTable(); reportData.destroy(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreatePdfFromTable implements IScript { public void execute(IContainerContext context) throws OException { ReportBuilder rb = ReportBuilder.createNew("PdfTest3"); Table reportData = Table.tableNew(); rb.setOutputTable(reportData); rb.runReport(); String properties = "ColumnTitleRowColor=WhiteSmoke;OddRowColor=AliceBlue;GroupTotalRowColor=HoneyDew;" + "TotalRowColor=LavenderBlush;GridColor=Gainsboro;FooterRight=\"Page <0>\";GridConfiguration"; rb.createPdfFromTable(reportData, "C:\\tmp\\ReportBuilderCreatePdfFromTable.pdf", properties); reportData.destroy(); rb.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderGetReportListForUser implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl = ReportBuilder.getReportListWithOutputsForUser(); reportTbl.viewTable(); //see all the reports the user can access reportTbl.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class innovationDayWarGames implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n\n"); OConsole.oprint("Generate War Games Messages\n"); // Create Message Subject String messageSubject = "WAR-GAMES"; // Create Message Table Table messageTable = ReportBuilder.createMessageTable(); // Create the Message Data messageTable.setInt( "report_run_id", 1, 0); messageTable.setInt( "report_id", 1, 0); messageTable.setString("report_name", 1, "Direct Update"); messageTable.setInt( "report_delivery", 1, 0); messageTable.setInt( "report_row_count", 1, 1); messageTable.setString("report_filename", 1, " "); messageTable.setInt( "report_viewer_action", 1, 0); // Create a Message Data Table Table messageData = Table.tableNew("Message Data"); messageData.addCols("S(text_col)"); messageData.addRow(); messageTable.setTable( "report_data_table", 1, messageData); messageData.setString("text_col", 1, "Good"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "morning"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "everyone"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, " "); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "Shall"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "we"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "play"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "a"); ReportBuilder.generateMessage(messageSubject, messageTable); Debug.sleep(2000); messageData.setString("text_col", 1, "game ?"); ReportBuilder.generateMessage(messageSubject, messageTable); // messageTable.viewTable(); messageTable.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class getWorkbookData implements IScript { public void execute(IContainerContext context) throws OException { Table dataTable = new Table("workbook data"); ReportBuilder.createTableFromWorkbook(dataTable, "WorkbookName=c:\\tmp\\testInput.xlsx;WorksheetName=Sheet1;HeaderRow=1;StartDataCell=A1"); dataTable.viewTable(); dataTable.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class createWorkbook implements IScript { public void execute(IContainerContext context) throws OException { Table currencyList = Table.tableNew(); String what = "*"; String from = "currency"; String where = "id_number >= 0"; DBaseTable.loadFromDbWithSQL(currencyList, what, from, where); currencyList.viewTable(); ReportBuilder.createWorkbookFromTable(currencyList, "WorkbookName=c:\\tmp\\testOutput.xlsx;WorksheetName=Sheet1;OverWriteFile=YES;StartingCell=A1;OutputColumnTitles=Yes;WorksheetAction=Replace;Style=Blue;GridLines=On;"); currencyList.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJson implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = new Table("Data"); dataTbl.addCol("int", COL_TYPE_ENUM.COL_INT); dataTbl.addCol("long", COL_TYPE_ENUM.COL_INT64); dataTbl.addCol("double", COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol("string", COL_TYPE_ENUM.COL_STRING); dataTbl.addCol("dtm", COL_TYPE_ENUM.COL_DATE_TIME); dataTbl.addRow(); dataTbl.setInt("int", 1, 1234); dataTbl.setInt64("long", 1, 123456789); dataTbl.setDouble("double", 1, 1234.5678); dataTbl.setString("string", 1, "Hello World"); dataTbl.setDateTimeByParts("dtm", 1, OCalendar.today(), 123); Table subTbl = dataTbl.copyTable(); dataTbl.addCol("SubTable", COL_TYPE_ENUM.COL_TABLE); dataTbl.setTable("SubTable", 1, subTbl); dataTbl.viewTable(); ReportBuilder.createJsonFileFromTable(dataTbl, "c:\\tmp\\RbJsonTest.json", "OverWriteFile=Yes; TableName=MainTable"); ReportBuilder.createJsonFileFromTable(dataTbl, "c:\\tmp\\RbJsonTest2.json"); dataTbl.dispose(); } } JSON output { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00" } ] } ] }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJsonStringFromTable implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = new Table("Data"); dataTbl.addCol("int", COL_TYPE_ENUM.COL_INT); dataTbl.addCol("long", COL_TYPE_ENUM.COL_INT64); dataTbl.addCol("double", COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol("string", COL_TYPE_ENUM.COL_STRING); dataTbl.addCol("dtm", COL_TYPE_ENUM.COL_DATE_TIME); dataTbl.addRow(); dataTbl.setInt("int", 1, 1234); dataTbl.setInt64("long", 1, 123456789); dataTbl.setDouble("double", 1, 1234.5678); dataTbl.setString("string", 1, "Hello World"); dataTbl.setDateTimeByParts("dtm", 1, OCalendar.today(), 123); Table subTbl = dataTbl.copyTable(); dataTbl.addCol("SubTable", COL_TYPE_ENUM.COL_TABLE); dataTbl.setTable("SubTable", 1, subTbl); dataTbl.viewTable(); String jsonString = ReportBuilder.createJsonStringFromTable(dataTbl, "TableName=MainTable"); OConsole.oprint("\n"+jsonString+"\n"); jsonString = ReportBuilder.createJsonStringFromTable(dataTbl); OConsole.oprint("\n"+jsonString+"\n"); dataTbl.dispose(); } } JSON output { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00" } ] } ] }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateJson implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = ReportBuilder.createTableFromJsonFile("c:\\tmp\\RbJsonTest.json"); dataTbl.viewTable(); dataTbl.dispose(); } } JSON input { "MainTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "boolean": false, "SubTable": [ { "int": 1234, "long": 123456789, "double": 1234.5678, "string": "Hello World", "dtm": "2004-02-06T00:02:03-05:00", "boolean": true } ] } ] }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportBuilderCreateTableFromJsonString implements IScript { public void execute(IContainerContext context) throws OException { String jsonString = "{"+ " \"MainTable\": ["+ " {"+ " \"int\": 1234,"+ " \"long\": 123456789,"+ " \"double\": 1234.5678,"+ " \"string\": \"Hello World\","+ " \"dtm\": \"2004-02-06T00:02:03-05:00\","+ " \"boolean\": false,"+ " \"SubTable\": ["+ " {"+ " \"int\": 1234,"+ " \"long\": 123456789,"+ " \"double\": 1234.5678,"+ " \"string\": \"Hello World\","+ " \"dtm\": \"2004-02-06T00:02:03-05:00\","+ " \"boolean\": true"+ " }"+ " ]"+ " }"+ " ]"+ "}"; Table dataTbl = ReportBuilder.createTableFromJsonString(jsonString); dataTbl.viewTable(); dataTbl.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SnapshotFileTest implements IScript { public void execute(IContainerContext context) throws OException { Table pTable = null; try { pTable = ReportBuilder.createTableFromSnapshot("C:\\tmp\\test.tss"); } catch(OException oex) { OConsole.oprint("WARN: Unable to convert Snapshot to Table [" + oex.getMessage() + "]\n"); } pTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SnapshotFileTest implements IScript { public void execute(IContainerContext context) throws OException { Table pTable = Table.tableNew(); DBase.runSql("select * from currency"); DBase.createTableOfQueryResults(pTable); try { ReportBuilder.createSnapshotFromTable(pTable, "C:\\tmp\\test.tss", true); } catch(OException oex) { OConsole.oprint("WARN: Unable to convert Snapshot to Table [" + oex.getMessage() + "]\n"); } pTable.destroy(); } }
```

## Provenance

Embedded pages: `ReportBuilder.html`, `ReportBuilder_1.html`
