# ReportAudit

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ReportAudit extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for running auditing report outputs

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ReportAudit wrapCPtr(long cPtr, boolean ownPtr)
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

### `getAuditContext`

```java
public com.olf.openjvs.Table getAuditContext() throws com.olf.openjvs.OException
```

Returns a table with the properties of the report audit context. ASSOCIATED_GUI_PROCESS: Report Plan Editor MINIMUM_SYSTEM_VERSION: V18

**Returns:** Returns a table with the properties of the report audit context.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrGetReportAuditContextForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Creates a ReportAudit object for the specified report plan ReportAudit rb = ReportAudit.createNew("Report Plan Name"); Table auditContext = ra.getAuditContext(); auditContext.viewTable(); rb.dispose(); }catch(Exception e) { } } }

### `setReportOutputSuccess`

```java
public int setReportOutputSuccess(java.lang.String ReportOutputName, java.lang.String FullFilePath) throws com.olf.openjvs.OException
```

ReportAudit object to save a successful run of report plan MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- ReportOutputName - The name of the plan output.
- FullFilePath - Full Path of the output file.

**Returns:** On success, OLF_RETURN_SUCCEED. On failure, OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OExeception - ReportAudit object is invalid.

**AvsFunction:** DxrSetReportAuditRecordSuccess

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try{ // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string output_file = "c:\tmp\someReport.pdf"; // record the successful output of the report (simple) ra.setReportOutputSuccess("test_report", output_file); // If we knew the number of rows we could do this ra.setReportOutputSuccess("test_report", output_file, num_or_rows); // If we wanted to override the extension or use a different extension we could do this ra.setReportOutputSuccess("test_report", output_file, "pdf"); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }

### `setReportOutputSuccess`

```java
public int setReportOutputSuccess(java.lang.String ReportOutputName, java.lang.String FullFilePath, int ReportRowCount) throws com.olf.openjvs.OException
```

ReportAudit object to save a successful run of report plan MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- ReportOutputName - The name of the plan output.
- FullFilePath - Full Path of the output file.
- ReportRowCount - The number of the report row count. Default value 0

**Returns:** On success, OLF_RETURN_SUCCEED. On failure, OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OExeception - ReportAudit object is invalid.

**AvsFunction:** DxrSetReportAuditRecordSuccess

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try{ // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string output_file = "c:\tmp\someReport.pdf"; // record the successful output of the report (simple) ra.setReportOutputSuccess("test_report", output_file); // If we knew the number of rows we could do this ra.setReportOutputSuccess("test_report", output_file, num_or_rows); // If we wanted to override the extension or use a different extension we could do this ra.setReportOutputSuccess("test_report", output_file, "pdf"); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }

### `setReportOutputSuccess`

```java
public int setReportOutputSuccess(java.lang.String ReportOutputName, java.lang.String FullFilePath, int ReportRowCount, java.lang.String FileExtType) throws com.olf.openjvs.OException
```

ReportAudit object to save a successful run of report plan MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- ReportOutputName - The name of the plan output.
- FullFilePath - Full Path of the output file.
- ReportRowCount - The number of the report row count. Default value 0
- FileExtType - file extension (e.g. "csv"). Default value null

**Returns:** On success, OLF_RETURN_SUCCEED. On failure, OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OExeception - ReportAudit object is invalid.

**AvsFunction:** DxrSetReportAuditRecordSuccess

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try{ // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string output_file = "c:\tmp\someReport.pdf"; // record the successful output of the report (simple) ra.setReportOutputSuccess("test_report", output_file); // If we knew the number of rows we could do this ra.setReportOutputSuccess("test_report", output_file, num_or_rows); // If we wanted to override the extension or use a different extension we could do this ra.setReportOutputSuccess("test_report", output_file, "pdf"); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }

### `setReportOutputSuccess`

```java
public int setReportOutputSuccess(java.lang.String ReportOutputName, java.lang.String FullFilePath, java.lang.String FileExtType) throws com.olf.openjvs.OException
```

ReportAudit object to save a successful run of report plan MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- ReportOutputName - The name of the plan output.
- FullFilePath - Full Path of the output file.
- FileExtType - file extension (e.g. "csv"). Default value null

**Returns:** On success, OLF_RETURN_SUCCEED. On failure, OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OExeception - ReportAudit object is invalid.

**AvsFunction:** DxrSetReportAuditRecordSuccessNoRowCount

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try{ // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string output_file = "c:\tmp\someReport.pdf"; // record the successful output of the report (simple) ra.setReportOutputSuccess("test_report", output_file); // If we knew the number of rows we could do this ra.setReportOutputSuccess("test_report", output_file, num_or_rows); // If we wanted to override the extension or use a different extension we could do this ra.setReportOutputSuccess("test_report", output_file, "pdf"); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }

### `setReportOutputFailure`

```java
public int setReportOutputFailure(java.lang.String ReportOutputName, java.lang.String ErrorText) throws com.olf.openjvs.OException
```

Recording the specified report plan failure MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- ReportOutputName - The name of the plan output.
- ErrorText - Error message generated from running the plan.

**Returns:** On success, OLF_RETURN_SUCCEED. On failure, OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OExeception - ReportAudit object is invalid.

**AvsFunction:** DxrSetReportAuditRecordFailure

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string error = "report error"; // record the failure of the report ra.setReportOutputFailure("test_report", error); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }

### `getAuditReportId`

```java
public int getAuditReportId() throws com.olf.openjvs.OException
```

retrieve dxr_report_log_id of the Report Audit Object MINIMUM_SYSTEM_VERSION: V18

**Returns:** dxr_report_log_id of the Report Audit Object

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrGetReportAuditRecordLogId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); int report_log_id = ra.getAuditReportId(); // Clean / Tidy up object ra.dispose(); } catch(Exception ex) { } } }

### `getAuditReportPlanName`

```java
public java.lang.String getAuditReportPlanName() throws com.olf.openjvs.OException
```

retrieve dxr_plan_name of the Report Audit Object MINIMUM_SYSTEM_VERSION: V18

**Returns:** dxr_plan_name of the Report Audit Object

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrGetReportAuditRecordPlanName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // record the failure of the report ra.setReportOutputFailure("test_report", error); String report_seq_id = ra.getAuditReportPlanName(); // Clean / Tidy up object ra.dispose(); } catch(Exception ex) { } } }

### `getAuditReportSeqId`

```java
public int getAuditReportSeqId() throws com.olf.openjvs.OException
```

retrieve dxr_report_seqid of the Report Audit Object MINIMUM_SYSTEM_VERSION: V18

**Returns:** dxr_report_seqid of the Report Audit Object

**Throws**
- com.olf.openjvs.OException - OException when Dxr_report_seqid <0

**AvsFunction:** DxrGetReportAuditRecordSeqId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // record the failure of the report ra.setReportOutputFailure("test_report", error); int report_seq_id = ra.getAuditReportSeqId(); // Clean / Tidy up object ra.dispose(); } catch(Exception ex) { } } }

### `isRunningFromReportingDesktop`

```java
public static boolean isRunningFromReportingDesktop() throws com.olf.openjvs.OException
```

This function checks the argt for a report_context. If it exists the script was run from the Reporting Desktop. MINIMUM_SYSTEM_VERSION: V22

**Returns:** true if run from the Reporting Desktop, otherwise false

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** DxrScriptRunFromReportingDesktop

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { bool isRunningFromReportingDesktop = ReportAudit.isRunningFromReportingDesktop(); } }

### `createNew`

```java
public static ReportAudit createNew() throws com.olf.openjvs.OException
```

Creates a ReportAudit object based on the argument table passed to the plugin in the context. The object will be used to signal an appropriate success or failure status. MINIMUM_SYSTEM_VERSION: V18

**Returns:** On success a ReportAudit object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified report plan does not exist; the user does not have execute permission for the plan.

**AvsFunction:** DxrCreateReportAuditObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new ReportAudit object based on the passed in context. ReportAudit rao = ReportAudit.createNew(); // Run the report // Record that the report succeeded and showed 10 records in viewer rao.setReportOutputSuccess("Screen", "Screen", 10); // Clean up rao.dispose(); } catch(OException oex) { OConsole.oprint("WARN: Unable to retrieve Report Audit record [" + oex.getMessage() + "]\n"); } } }

### `createNew`

```java
public static ReportAudit createNew(java.lang.String reportPlanName) throws com.olf.openjvs.OException
```

Creates a new ReportAudit object for the specified Report Plan name, allowing for the recording and audit of stand-alone reports i.e. Plans that use exernal plugins. ASSOCIATED_GUI_PROCESS: Report Plan Editor MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- reportPlanName - The name of a report plan.

**Returns:** On success a ReportAudit object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified report plan does not exist; the user does not have execute permission for the plan.

**AvsFunction:** DxrCreateReportAuditObjectFromPlanName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { String ReportName = "External Report Plan" String OutputUrl = "file:///C:/tmp/output.pdf" // Run Report OConsole.oprint("INFO: Run Report [" + ReportName + "]\n"); // Create Report Audit Records try { // Creates a new ReportAudit object for the specified Report Plan by Name ReportAudit rbo = ReportAudit.createNew(ReportName); // Record the Report Outputs in this case Screen and PDF examples containing 10 records rao.setReportOutputSuccess("Screen", "Screen", 10); rao.setReportOutputSuccess("To PDF", OutputUrl, 10); // Clean up rbo.dispose(); } catch(OException oex) { OConsole.oprint("WARN: Unable to create a Report Audit record [" + oex.getMessage() + "]\n"); } } }

### `createNew`

```java
public static ReportAudit createNew(int dxr_report_log_id) throws com.olf.openjvs.OException
```

Load an existing ReportAudit object for a pre-run report specified by the Report Log ID with the highest seqID. This would be used to add additional status updates to a previously run report ASSOCIATED_GUI_PROCESS: Report Plan Editor MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- dxr_report_log_id - The ID of a report audit log entry.

**Returns:** On success a ReportAudit object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified report log ID does not exist.

**AvsFunction:** DxrCreateReportAuditObjectFromLogId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { // Associated Report Run Log ID int ReportLogId = 20001; OConsole.oprint("INFO: Update a Report Audit Record [" + ReportLogId + "]\n"); // Update an existing Report Audit Record with an appropriate status try { // Create a new ReportAudit object based on the passing context. ReportAudit rao = ReportAudit.createNew(ReportLogId); // Add a new screen output (success) rao.setReportOutputSuccess("Screen", "Screen", 10); // Clean up rao.dispose(); } catch(OException oex) { OConsole.oprint("WARN: Unable to reload a Report Audit record [" + oex.getMessage() + "]\n"); } } }

### `destroy`

```java
public static void destroy( ReportAudit Rao_jvsgiveupownership)
```

Destroys a ReportAudit object ASSOCIATED_GUI_PROCESS: Report Plan Editor MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- Rao_jvsgiveupownership -

**AvsFunction:** DxrDestroyReportAuditObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Creates a ReportAudit object for the specified report plan ReportAudit rb = ReportAudit.createNew("Report Plan Name"); rb.dispose(); }catch(Exception e) { } } }

### `convertFilePathToUrl`

```java
public static java.lang.String convertFilePathToUrl(java.lang.String filePath) throws com.olf.openjvs.OException
```

Converts a file path to a file URL MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- filePath - The file path to be converted to a URL.

**Returns:** On success a file URL. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the file path is invalid or is already a file URL.

**AvsFunction:** DxrConvertFilePathToUrlForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertFilePathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert File Path To Url!\n"); String fileName = "C:\\tmp\\abc.pdf"; try { String url = ReportAudit.convertFilePathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex0.toString() + "\n"); } fileName = "\\\\li-dskdev011\\C:\\tmp\\abc.pdf"; try { String url = ReportAudit.convertFilePathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex1) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex1.toString() + "\n"); } //negative test fileName = "file:///C:/tmp/abc.pdf"; try { String url = ReportAudit.convertFilePathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "] (should have failed)\n"); } catch(Exception ex2) { OConsole.oprint("Negative test succeeded\n"); OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex2.toString() + "\n"); } } }

### `convertFileUrlToPath`

```java
public static java.lang.String convertFileUrlToPath(java.lang.String fileUrl) throws com.olf.openjvs.OException
```

Converts a file url to a file path MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- fileUrl - The file url to be converted to a path.

**Returns:** On success a file path. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the file URL is invalid.

**AvsFunction:** DxrConvertFileUrlToPathForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertFilePathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert File Path To Url!\n"); String fileUrl = "file:///C:/tmp/abc.pdf"; try { String path = ReportAudit.convertFileUrlToPath(fileUrl); OConsole.oprint("Converted [" + fileUrl + "] to path [" + path + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileUrl + "] to file path: " + ex0.toString() + "\n"); } } }

### `convertDirectoryPathToUrl`

```java
public static java.lang.String convertDirectoryPathToUrl(java.lang.String directoryPath) throws com.olf.openjvs.OException
```

Converts a directory path to a directory URL MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- directoryPath - The directory path to be converted to a URL.

**Returns:** On success a file URL. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the directory path is invalid or is already a directory URL.

**AvsFunction:** DxrConvertDirectoryPathToUrlForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertDirectoryPathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert Directory Path To Url!\n"); String fileName = "/Report Builder/Reports/PdfTest3.pdf"; try { String url = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex0.toString() + "\n"); } //negative test fileName = "openlink_dirnode:////Report Builder/Reports/PdfTest3.pdf"; try { String url = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "] (should have failed)\n"); } catch(Exception ex2) { OConsole.oprint("Negative test succeeded\n"); OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex2.toString() + "\n"); } } }

### `convertDirectoryUrlToPath`

```java
public static java.lang.String convertDirectoryUrlToPath(java.lang.String directoryUrl) throws com.olf.openjvs.OException
```

Converts a directory URL to a directory path MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- directoryUrl - The directory URL to be converted to a path.

**Returns:** On success a file Path. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the directory URL is invalid.

**AvsFunction:** DxrConvertDirectoryUrlToPathForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertDirectoryPathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert Directory Path To Url!\n"); String fileUrl = "openlink_dirnode:///Report Builder/Reports/PdfTest3.pdf"; try { String path = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileUrl + "] to path [" + path + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileUrl + "] to path: " + ex0.toString() + "\n"); } } }

### `convertDatabaseTableToUrl`

```java
public static java.lang.String convertDatabaseTableToUrl(java.lang.String tableName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `convertDatabaseTableToUrl`

```java
public static java.lang.String convertDatabaseTableToUrl(java.lang.String tableName, java.lang.String key1) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `convertDatabaseTableToUrl`

```java
public static java.lang.String convertDatabaseTableToUrl(java.lang.String tableName, java.lang.String key1, java.lang.String key2) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `convertDatabaseTableToUrl`

```java
public static java.lang.String convertDatabaseTableToUrl(java.lang.String tableName, java.lang.String key1, java.lang.String key2, java.lang.String key3) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `convertDatabaseTableToUrl`

```java
public static java.lang.String convertDatabaseTableToUrl(java.lang.String tableName, java.lang.String key1, java.lang.String key2, java.lang.String key3, java.lang.String key4) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `convertDatabaseTableToUrl`

```java
public static java.lang.String convertDatabaseTableToUrl(java.lang.String tableName, java.lang.String key1, java.lang.String key2, java.lang.String key3, java.lang.String key4, java.lang.String key5) throws com.olf.openjvs.OException
```

Converts a file path to a file URL MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- tableName - The database table.
- key1 - The first key to locate the record (optional).
- key2 - The second key to locate the record (optional).
- key3 - The third key to locate the record (optional).
- key4 - The fourth key to locate the record (optional).
- key5 - The fifth key to locate the record (optional).

**Returns:** On success a file URL. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the directory path is invalid or is already a directory URL.

**AvsFunction:** DxrConvertDatabaseTableToUrlForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertDirectoryPathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert Directory Path To Url!\n"); String fileName = "/Report Builder/Reports/PdfTest3.pdf"; try { String url = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex0.toString() + "\n"); } //negative test fileName = "openlink_dirnode:////Report Builder/Reports/PdfTest3.pdf"; try { String url = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "] (should have failed)\n"); } catch(Exception ex2) { OConsole.oprint("Negative test succeeded\n"); OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex2.toString() + "\n"); } } }

### `getReportAuditRecordsByRunId`

```java
public static com.olf.openjvs.Table getReportAuditRecordsByRunId(int dxr_report_log_id) throws com.olf.openjvs.OException
```

Returns a table with the audit records for the specified run ID. MINIMUM_SYSTEM_VERSION: V18

**Returns:** On success a table with the audit records. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified run id does not exist.

**AvsFunction:** DxrGetReportAuditRecordsByRunIdForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new ReportAudit object based on the passing context. Table audit = ReportAudit.getReportAuditRecordsByRunId(20001); audit.viewTable(); audit.dispose(); }catch(Exception e) { } } }

### `purge`

```java
public static int purge(int CalendarDaysToRetain) throws com.olf.openjvs.OException
```

This will purge the any report audit log records that are older than the current date minus the number of calendar days provide as an argument. MINIMUM_SYSTEM_VERSION: V18.0 SECURITY: Security Privilege 2001853.

**Parameters**
- CalendarDaysToRetain - Number of calendar day to retain

**Returns:** OLF_RETURN_SUCCEED on success and a negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid number of Calendar days i.e. less than 1, or if Security Privilege 2001853 not enabled.

**AvsFunction:** DxrPurgeReportLogs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; // Purge any Report Logs over 30 day old (based on current date) ReportAudit.purge(CalendarDaysToRetain); } }

### `purgeByReportName`

```java
public static int purgeByReportName(java.lang.String ReportName, int CalendarDaysToRetain) throws com.olf.openjvs.OException
```

This will purge the any report audit log records that for the specified report name that are older than the current date minus the number of calendar days provide as an argument. MINIMUM_SYSTEM_VERSION: V18.0 SECURITY: Security Privilege 2001853.

**Parameters**
- ReportName - The name of the Report to be purged.
- CalendarDaysToRetain - Number of calendar day to retain.

**Returns:** OLF_RETURN_SUCCEED on success and a negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid or unknown Report Name is provided or an invalid number of Calendar days i.e. less than 1, or if Security Privilege 2001853 not enabled.

**AvsFunction:** DxrPurgeReportLogsByReportName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; String ReportName = "test report name"; // Purge any Report Logs for a specifically named report over 30 day old (based on current date) ReportAudit.purgeByReportName(ReportName, CalendarDaysToRetain); } }

### `purgeByReportCategory`

```java
public static int purgeByReportCategory(java.lang.String ReportCategory, int CalendarDaysToRetain) throws com.olf.openjvs.OException
```

This will purge the any report audit log records that are in a specified report category / group and that are older than the current date minus the number of calendar days provide as an argument. MINIMUM_SYSTEM_VERSION: V18.0 SECURITY: Security Privilege 2001853.

**Parameters**
- ReportCategory - The name of the Report Category or group to be purged.
- CalendarDaysToRetain - Number of calendar day to retain

**Returns:** OLF_RETURN_SUCCEED on success and a negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid or unknown report category is provided or an invalid number of calendar days i.e. less than 1, or if Security Privilege 2001853 not enabled.

**AvsFunction:** DxrPurgeReportLogsByReportCategory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; String ReportCategory = "General"; // Purge any Report Logs for a specifically named report category over 30 day old (based on current date) ReportAudit.purgeByReportCategory(ReportCategory, CalendarDaysToRetain); } }

### `purgeByReportType`

```java
public static int purgeByReportType(int ReportType, int CalendarDaysToRetain) throws com.olf.openjvs.OException
```

This will purge the any report audit log records that are in a specified report / plan type and that are older than the current date minus the number of calendar days provide as an argument. MINIMUM_SYSTEM_VERSION: V18.0 SECURITY: Security Privilege 2001853.

**Parameters**
- ReportType - The type of the Report or Plan type to be purged.
- CalendarDaysToRetain - Number of calendar day to retain

**Returns:** OLF_RETURN_SUCCEED on success and a negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an unsupported report type is provided or an invalid number of calendar days i.e. less than 1, or if Security Privilege 2001853 not enabled.

**AvsFunction:** DxrPurgeReportLogsByReportType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; // Support Report / Plan Types // --------------------------- // 0 - Report Builder // 1 - Plan using Report Builder // 2 - Plan using Report Plugin // 3 - Plan using Report Manager // 4 - Plan using RiskPak // 5 - Not currently supported // 6 - Plan using External Plugin int ReportType = 6; // Purge any Report Logs for a specifically named report / plan type over 30 day old (based on current date) ReportAudit.purgeByReportType(ReportType, CalendarDaysToRetain); } }

### `purgeRemovedReports`

```java
public static int purgeRemovedReports() throws com.olf.openjvs.OException
```

This will purge the any report audit log records that are related to deleted or un-saved reports. MINIMUM_SYSTEM_VERSION: V18.0 SECURITY: Security Privilege 2001853.

**Returns:** OLF_RETURN_SUCCEED on success and a negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if Security Privilege 2001853 not enabled.

**AvsFunction:** DxrPurgeReportLogsForDeletedReports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Purge any Report Logs associated with deleted or un-saved reports ReportAudit.purgeRemovedReports(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Creates a ReportAudit object for the specified report plan ReportAudit rb = ReportAudit.createNew("Report Plan Name"); Table auditContext = ra.getAuditContext(); auditContext.viewTable(); rb.dispose(); }catch(Exception e) { } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try{ // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string output_file = "c:\tmp\someReport.pdf"; // record the successful output of the report (simple) ra.setReportOutputSuccess("test_report", output_file); // If we knew the number of rows we could do this ra.setReportOutputSuccess("test_report", output_file, num_or_rows); // If we wanted to override the extension or use a different extension we could do this ra.setReportOutputSuccess("test_report", output_file, "pdf"); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // Generate the Report string error = "report error"; // record the failure of the report ra.setReportOutputFailure("test_report", error); } catch(Exception ex) { } // Clean / Tidy up object if (ra != null) ra.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); int report_log_id = ra.getAuditReportId(); // Clean / Tidy up object ra.dispose(); } catch(Exception ex) { } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // record the failure of the report ra.setReportOutputFailure("test_report", error); String report_seq_id = ra.getAuditReportPlanName(); // Clean / Tidy up object ra.dispose(); } catch(Exception ex) { } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Allocate a Report Audit Object ReportAudit ra = ReportAudit.createNew(); // record the failure of the report ra.setReportOutputFailure("test_report", error); int report_seq_id = ra.getAuditReportSeqId(); // Clean / Tidy up object ra.dispose(); } catch(Exception ex) { } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { bool isRunningFromReportingDesktop = ReportAudit.isRunningFromReportingDesktop(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new ReportAudit object based on the passed in context. ReportAudit rao = ReportAudit.createNew(); // Run the report // Record that the report succeeded and showed 10 records in viewer rao.setReportOutputSuccess("Screen", "Screen", 10); // Clean up rao.dispose(); } catch(OException oex) { OConsole.oprint("WARN: Unable to retrieve Report Audit record [" + oex.getMessage() + "]\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { String ReportName = "External Report Plan" String OutputUrl = "file:///C:/tmp/output.pdf" // Run Report OConsole.oprint("INFO: Run Report [" + ReportName + "]\n"); // Create Report Audit Records try { // Creates a new ReportAudit object for the specified Report Plan by Name ReportAudit rbo = ReportAudit.createNew(ReportName); // Record the Report Outputs in this case Screen and PDF examples containing 10 records rao.setReportOutputSuccess("Screen", "Screen", 10); rao.setReportOutputSuccess("To PDF", OutputUrl, 10); // Clean up rbo.dispose(); } catch(OException oex) { OConsole.oprint("WARN: Unable to create a Report Audit record [" + oex.getMessage() + "]\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { // Associated Report Run Log ID int ReportLogId = 20001; OConsole.oprint("INFO: Update a Report Audit Record [" + ReportLogId + "]\n"); // Update an existing Report Audit Record with an appropriate status try { // Create a new ReportAudit object based on the passing context. ReportAudit rao = ReportAudit.createNew(ReportLogId); // Add a new screen output (success) rao.setReportOutputSuccess("Screen", "Screen", 10); // Clean up rao.dispose(); } catch(OException oex) { OConsole.oprint("WARN: Unable to reload a Report Audit record [" + oex.getMessage() + "]\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Creates a ReportAudit object for the specified report plan ReportAudit rb = ReportAudit.createNew("Report Plan Name"); rb.dispose(); }catch(Exception e) { } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertFilePathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert File Path To Url!\n"); String fileName = "C:\\tmp\\abc.pdf"; try { String url = ReportAudit.convertFilePathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex0.toString() + "\n"); } fileName = "\\\\li-dskdev011\\C:\\tmp\\abc.pdf"; try { String url = ReportAudit.convertFilePathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex1) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex1.toString() + "\n"); } //negative test fileName = "file:///C:/tmp/abc.pdf"; try { String url = ReportAudit.convertFilePathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "] (should have failed)\n"); } catch(Exception ex2) { OConsole.oprint("Negative test succeeded\n"); OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex2.toString() + "\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertFilePathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert File Path To Url!\n"); String fileUrl = "file:///C:/tmp/abc.pdf"; try { String path = ReportAudit.convertFileUrlToPath(fileUrl); OConsole.oprint("Converted [" + fileUrl + "] to path [" + path + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileUrl + "] to file path: " + ex0.toString() + "\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertDirectoryPathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert Directory Path To Url!\n"); String fileName = "/Report Builder/Reports/PdfTest3.pdf"; try { String url = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex0.toString() + "\n"); } //negative test fileName = "openlink_dirnode:////Report Builder/Reports/PdfTest3.pdf"; try { String url = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileName + "] to url [" + url + "] (should have failed)\n"); } catch(Exception ex2) { OConsole.oprint("Negative test succeeded\n"); OConsole.oprint("Can't convert [" + fileName + "] to url: " + ex2.toString() + "\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditConvertDirectoryPathToUrl implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test Convert Directory Path To Url!\n"); String fileUrl = "openlink_dirnode:///Report Builder/Reports/PdfTest3.pdf"; try { String path = ReportAudit.convertDirectoryPathToUrl(fileName); OConsole.oprint("Converted [" + fileUrl + "] to path [" + path + "]\n"); } catch(Exception ex0) { OConsole.oprint("Can't convert [" + fileUrl + "] to path: " + ex0.toString() + "\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReportAuditTest1 implements IScript { public void execute(IContainerContext context) throws OException { try { // Create a new ReportAudit object based on the passing context. Table audit = ReportAudit.getReportAuditRecordsByRunId(20001); audit.viewTable(); audit.dispose(); }catch(Exception e) { } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; // Purge any Report Logs over 30 day old (based on current date) ReportAudit.purge(CalendarDaysToRetain); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; String ReportName = "test report name"; // Purge any Report Logs for a specifically named report over 30 day old (based on current date) ReportAudit.purgeByReportName(ReportName, CalendarDaysToRetain); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; String ReportCategory = "General"; // Purge any Report Logs for a specifically named report category over 30 day old (based on current date) ReportAudit.purgeByReportCategory(ReportCategory, CalendarDaysToRetain); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int CalendarDaysToRetain = 30; // Support Report / Plan Types // --------------------------- // 0 - Report Builder // 1 - Plan using Report Builder // 2 - Plan using Report Plugin // 3 - Plan using Report Manager // 4 - Plan using RiskPak // 5 - Not currently supported // 6 - Plan using External Plugin int ReportType = 6; // Purge any Report Logs for a specifically named report / plan type over 30 day old (based on current date) ReportAudit.purgeByReportType(ReportType, CalendarDaysToRetain); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Purge any Report Logs associated with deleted or un-saved reports ReportAudit.purgeRemovedReports(); } }
```

## Provenance

Embedded pages: `ReportAudit.html`, `ReportAudit_1.html`
