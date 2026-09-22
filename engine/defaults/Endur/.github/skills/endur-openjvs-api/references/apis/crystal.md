# Crystal

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Crystal extends java.lang.Object`

This class provides functionality for generating and dealing with crystal reports

## Constructors

### `Crystal`

```java
public Crystal()
```

No description documented.

## Methods

### `tablePrintCrystalReport`

```java
public static int tablePrintCrystalReport( Table report_table, java.lang.String report_file) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name); if (retval == 1){ main_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }

### `tablePrintCrystalReport`

```java
public static int tablePrintCrystalReport( Table report_table, java.lang.String report_file, int bypass_logon) throws OException
```

Runs the specified crystal_active_data_report and prints it to the default printer. Active data is supplied to the report via the active_data_table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - An active data table used as input to the Crystal report
- report_file - The full path and filename of a Crystal active data report (.rpt file)
- bypass_logon -

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name, -1); if (retval == 1){ main_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }

### `tablePrintCrystalReport`

```java
public static int tablePrintCrystalReport( Table report_table, java.lang.String report_file, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- param_table -

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name, param_table); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }

### `tablePrintCrystalReport`

```java
public static int tablePrintCrystalReport( Table report_table, java.lang.String report_file, Table param_table, int bypass_logon) throws OException
```

Runs the specified crystal_active_data_param_report and prints it to the default printer. Active data is supplied to the report via the active_data_table. The first row of param_table supplies values to the Crystal parameter fields defined in the report. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - An active data table used as input to the Crystal report
- report_file - The full path and filename of a Crystal active data report with parameter fields (.rpt file)
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name, param_table, -1); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }

### `tablePrintCrystalReportWithSubreports`

```java
public static int tablePrintCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- subreport_table -

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReportWithSubreports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String rpt_file; Table tblMainReport, tblDetailSubReport, tblPageFooterSubReport, tblSubReports; int retval; // Setup Main Report tblMainReport = Table.tableNew("Main Report"); tblMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblMainReport.addNumRows(3); tblMainReport.setInt("id_column", 1, 20001); tblMainReport.setString("short_name", 1, "Name One"); tblMainReport.setString("desciption", 1, "Full Description of Name One"); tblMainReport.setInt("id_column", 2, 20002); tblMainReport.setString("short_name", 2, "Name Two"); tblMainReport.setString("desciption", 2, "Full Description of Name Two"); tblMainReport.setInt("id_column", 3, 20003); tblMainReport.setString("short_name", 3, "Name Three"); tblMainReport.setString("desciption", 3, "Full Description of Name Three"); //Setup SubReports tblDetailSubReport = Table.tableNew("Detail SubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("PageFooter SubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); //Setup SubReport Table and Add Subreports to it tblSubReports = Table.tableNew("Sub Reports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(2); tblSubReports.setTable("table_col", 1, tblDetailSubReport); tblSubReports.setTable("table_col", 2, tblPageFooterSubReport); rpt_file = "C:/Temp/STD_TEST.rpt"; tblMainReport.viewTable(); tblSubReports.viewTable(); retval = Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, rpt_file, tblSubReports); if (retval == 1){ OConsole.oprint("\nTABLE Crystal Print w\\Subreports Successful"); } else { OConsole.oprint("\nTABLE Crystal Print w\\Subreports Failed"); } // Destroy top-level tables(note: destroying parent tables also destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }

### `tablePrintCrystalReportWithSubreports`

```java
public static int tablePrintCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table, int bypass_logon) throws OException
```

Runs the specified Crystal Reports report_file and prints it to the default printer. Active data is supplied to the report via the report_table. The subreport_table supplies active data to all subreports embedded in the main report. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - A data table used as input to the Crystal report or a table with a single column of type COL_TYPE_ENUM.COL_TABLE, each row pointing to a data table. The second form is for supplying multiple tables to the main report (usually two tables linked by a key).
- report_file - The full path and filename of a Crystal active data report with embedded subreports (.rpt file).
- subreport_table - A table used to populate the subreports embedded in the main report. The subreport_table can have two forms. 1) It can be a single data table. This indicates that the main report only has a single subreport. 2) It can be a table with a single column of type COL_TYPE_ENUM.COL_TABLE where each row points to a table representing a separate sub-report. These rows can point to subreport data tables themselves or a table with a single column of type COL_TYPE_ENUM.COL_TABLE representing a subreport that requires multiple tables. The rows of subreport_table can be mixed, some being pointers to data tables and some being pointers to tables containing tables. NOTE: The data for multiple subreports is associated in order, from the top of the main report to the bottom (i.e. row one of subreport_table will be associated with the first subreport in the top-most section of the main report).
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReportWithSubreports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblPageHeaderSubReportHolder; Table tblDetailSubReport; Table tblPageFooterSubReport; Table tblSubReports; String ReportFilespec; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }

### `tablePrintCrystalReportWithSubreports`

```java
public static int tablePrintCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- subreport_table -
- param_table -

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReportWithSubreportsAndParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblPageHeaderSubReportHolder; Table tblDetailSubReport; Table tblPageFooterSubReport; Table tblSubReports; Table param_table = Util.NULL_TABLE; String ReportFilespec; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports,param_table); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }

### `tablePrintCrystalReportWithSubreports`

```java
public static int tablePrintCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table, Table param_table, int bypass_logon) throws OException
```

Runs the specified Crystal Reports report_file and prints it to the default printer. Active data is supplied to the report via the report_table. The subreport_table supplies active data to all subreports embedded in the main report. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - A data table used as input to the Crystal report or a table with a single column of type COL_TYPE_ENUM.COL_TABLE, each row pointing to a data table. The second form is for supplying multiple tables to the main report (usually two tables linked by a key).
- report_file - The full path and filename of a Crystal active data report with embedded subreports (.rpt file).
- subreport_table - A table used to populate the subreports embedded in the main report. The subreport_table can have two forms. 1) It can be a single data table. This indicates that the main report only has a single subreport. 2) It can be a table with a single column of type COL_TYPE_ENUM.COL_TABLE where each row points to a table representing a separate sub-report. These rows can point to subreport data tables themselves or a table with a single column of type COL_TYPE_ENUM.COL_TABLE representing a subreport that requires multiple tables. The rows of subreport_table can be mixed, some being pointers to data tables and some being pointers to tables containing tables. NOTE: The data for multiple subreports is associated in order, from the top of the main report to the bottom (i.e. row one of subreport_table will be associated with the first subreport in the top-most section of the main report).
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_PrintCrystalReportWithSubreportsAndParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblPageHeaderSubReportHolder; Table tblDetailSubReport; Table tblPageFooterSubReport; Table tblSubReports; Table param_table = Util.NULL_TABLE; String ReportFilespec; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, param_table, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }

### `tableViewCrystalReport`

```java
public static int tableViewCrystalReport( Table report_table, java.lang.String report_file) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "tran_num, deal_tracking_num, position, proceeds", "ab_tran", "deal_tracking_num > 20000"); // export the table schema to file called "c:/crystal/Ttxfile.ttx" // table.printTableToTtx("c:/crystal/Ttxfile.ttx"); // ****************************************************************** // Use TABLE_PrintTableToTtx (as above) to get the required ttx file. // Follow the guidelines in HowToUseTtxFile.txt to create a report // using the fields in the ttx file. Once the report is created, // calling Crystal.tableViewCrystalReport would populate the report with // data in 'table' and bring up a Crystal Report Viewer on the screen. // ****************************************************************** Crystal.tableViewCrystalReport(table, "c:/JuMaiscript/OpenJVSSampleScript/Crystal Reports/Ttxfile.rpt"); table.destroy(); } }

### `tableViewCrystalReport`

```java
public static int tableViewCrystalReport( Table report_table, java.lang.String report_file, int bypass_logon) throws OException
```

Runs the specified crystal_active_data_report and displays the output in a viewing window. Active data is supplied to the report via the active_data_table. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - An active data table used as input to the Crystal report
- report_file - The full path and filename of a Crystal active data report (.rpt file)
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "tran_num, deal_tracking_num, position, proceeds", "ab_tran", "deal_tracking_num > 20000"); // export the table schema to file called "c:/crystal/Ttxfile.ttx" // table.printTableToTtx("c:/crystal/Ttxfile.ttx"); // ****************************************************************** // Use TABLE_PrintTableToTtx (as above) to get the required ttx file. // Follow the guidelines in HowToUseTtxFile.txt to create a report // using the fields in the ttx file. Once the report is created, // calling Crystal.tableViewCrystalReport would populate the report with // data in 'table' and bring up a Crystal Report Viewer on the screen. // ****************************************************************** Crystal.tableViewCrystalReport(table, "c:/JuMaiscript/OpenJVSSampleScript/Crystal Reports/Ttxfile.rpt", -1); table.destroy(); } }

### `tableViewCrystalReport`

```java
public static int tableViewCrystalReport( Table report_table, java.lang.String report_file, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- param_table -

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and View It retval = Crystal.tableViewCrystalReport(main_table, report_name, param_table); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Failed"); } } }

### `tableViewCrystalReport`

```java
public static int tableViewCrystalReport( Table report_table, java.lang.String report_file, Table param_table, int bypass_logon) throws OException
```

Runs the specified crystal_active_data_param_report and displays the output in a viewing window. Active data is supplied to the report via the active_data_table. The first row of param_table supplies values to the Crystal parameter fields defined in the report. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - An active data table used as input to the Crystal report
- report_file - The full path and filename of a Crystal active data report with parameter fields (.rpt file)
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and View It retval = Crystal.tableViewCrystalReport(main_table, report_name, param_table, -1); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Failed"); } } }

### `tableViewCrystalReportWithSubreports`

```java
public static int tableViewCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- subreport_table -

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReportWithSubreports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }

### `tableViewCrystalReportWithSubreports`

```java
public static int tableViewCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table, int bypass_logon) throws OException
```

Runs the specified Crystal Reports report_file and prints it to the default printer. Active data is supplied to the report via the report_table. The subreport_table supplies active data to all subreports embedded in the main report. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - A data table used as input to the Crystal report or a table with a single column of type COL_TYPE_ENUM.COL_TABLE, each row pointing to a data table. The second form is for supplying multiple tables to the main report (usually two tables linked by a key).
- report_file - The full path and filename of a Crystal active data report with embedded subreports (.rpt file).
- subreport_table - A table used to populate the subreports embedded in the main report. The subreport_table can have two forms. 1) It can be a single data table. This indicates that the main report only has a single subreport. 2) It can be a table with a single column of type COL_TYPE_ENUM.COL_TABLE where each row points to a table representing a separate sub-report. These rows can point to subreport data tables themselves or a table with a single column of type COL_TYPE_ENUM.COL_TABLE representing a subreport that requires multiple tables. The rows of subreport_table can be mixed, some being pointers to data tables and some being pointers to tables containing tables. NOTE: The data for multiple subreports is associated in order, from the top of the main report to the bottom (i.e. row one of subreport_table will be associated with the first subreport in the top-most section of the main report).
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReportWithSubreports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }

### `tableViewCrystalReportWithSubreports`

```java
public static int tableViewCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- subreport_table -
- param_table -

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReportWithSubreportsAndParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, tblParameters); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }

### `tableViewCrystalReportWithSubreports`

```java
public static int tableViewCrystalReportWithSubreports( Table report_table, java.lang.String report_file, Table subreport_table, Table param_table, int bypass_logon) throws OException
```

Runs the specified Crystal Reports report_file and prints it to the default printer. Active data is supplied to the report via the report_table. The subreport_table supplies active data to all subreports embedded in the main report. The first row of param_table supplies values to the Crystal parameter fields defined in the report. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - A data table used as input to the Crystal report or a table with a single column of type COL_TYPE_ENUM.COL_TABLE, each row pointing to a data table. The second form is for supplying multiple tables to the main report (usually two tables linked by a key).
- report_file - The full path and filename of a Crystal active data report with embedded subreports (.rpt file).
- subreport_table - A table used to populate the subreports embedded in the main report. The subreport_table can have two forms. 1) It can be a single data table. This indicates that the main report only has a single subreport. 2) It can be a table with a single column of type COL_TYPE_ENUM.COL_TABLE where each row points to a table representing a separate sub-report. These rows can point to subreport data tables themselves or a table with a single column of type COL_TYPE_ENUM.COL_TABLE representing a subreport that requires multiple tables. The rows of subreport_table can be mixed, some being pointers to data tables and some being pointers to tables containing tables. NOTE: The data for multiple subreports is associated in order, from the top of the main report to the bottom (i.e. row one of subreport_table will be associated with the first subreport in the top-most section of the main report).
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ViewCrystalReportWithSubreportsAndParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, tblParameters, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }

### `tableExportCrystalReport`

```java
public static int tableExportCrystalReport( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- export_type -
- export_file -
- use_outdir -

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR); position_table.destroy(); } }

### `tableExportCrystalReport`

```java
public static int tableExportCrystalReport( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, int bypass_logon) throws OException
```

Runs the specified crystal_active_data_report and exports the output to the specified export_file in the format indicated by export_type. Active data is supplied to the report via the active_data_table. If export_file exists, it will be over written, else it will be created. If use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, the export_file string must contain a full path and filename. If use_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, the export file path is assumed to be the system default report directory and the export_file string should specify a filename only. Typical exports types are: CRYSTAL_EXPORT_TYPES.MS_EXCEL,HTML,CRYSTAL_EXPORT_TYPES.MS_WORD,CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS,CRYSTAL_EXPORT_TYPES.TAB_DELIM,CRYSTAL_EXPORT_TYPES.COMMA_DELIM,TEXT,CRYSTAL_EXPORT_TYPES.RICH_TEXT,IE2HTML,NETSCAPE2HTML, PDF See use_outdir_enumerations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - An active data table used as input to the Crystal report
- report_file - The full path and filename of a Crystal active data report (.rpt file)
- export_type - Crystal export type
- export_file - The full path and filename of the export file if use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, or the export filename only if use_outdir =CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR. The filename should include its extension.
- use_outdir - A flag to indicate whether or not to use the system default report directory for the export file. A value of CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR indicates the default directory will not be used. A value of CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR indicates the default directory will be used.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, bypass_logon); position_table.destroy(); } }

### `tableExportCrystalReport`

```java
public static int tableExportCrystalReport( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- export_type -
- export_file -
- use_outdir -
- param_table -

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReportWithParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; Table query_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path, query_table); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, query_table); query_table.destroy(); position_table.destroy(); } }

### `tableExportCrystalReport`

```java
public static int tableExportCrystalReport( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, Table param_table, int bypass_logon) throws OException
```

Runs the specified crystal_active_data_report and exports the output to the specified export_file in the format indicated by export_type. Active data is supplied to the report via the active_data_table. If export_file exists, it will be over written, else it will be created. If use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, the export_file string must contain a full path and filename. If use_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, the export file path is assumed to be the system default report directory and the export_file string should specify a filename only. Typical exports types are: CRYSTAL_EXPORT_TYPES.MS_EXCEL,HTML,CRYSTAL_EXPORT_TYPES.MS_WORD,CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS,CRYSTAL_EXPORT_TYPES.TAB_DELIM,CRYSTAL_EXPORT_TYPES.COMMA_DELIM,TEXT,CRYSTAL_EXPORT_TYPES.RICH_TEXT,CRYSTAL_EXPORT_TYPES.IE2HTML,CRYSTAL_EXPORT_TYPES.NETSCAPE2HTML,CRYSTAL_EXPORT_TYPES.PDF,CRYSTAL_EXPORT_TYPES.EDITABLE_RTF,CRYSTAL_EXPORT_TYPES.XML,CRYSTAL_EXPORT_TYPES.RPTR,CRYSTAL_EXPORT_TYPES.EXCELWORKBOOK See use_outdir_enumerations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - An active data table used as input to the Crystal report
- report_file - The full path and filename of a Crystal active data report (.rpt file)
- export_type - Crystal export type
- export_file - The full path and filename of the export file if use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, or the export filename only if use_outdir =CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR. The filename should include its extension.
- use_outdir - A flag to indicate whether or not to use the system default report directory for the export file. A value of CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR indicates the default directory will not be used. A value of CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR indicates the default directory will be used.
- param_table -
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReportWithParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; Table query_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path, query_table); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, query_table, bypass_logon); query_table.destroy(); position_table.destroy(); } }

### `tableExportCrystalReportWithSubreports`

```java
public static int tableExportCrystalReportWithSubreports( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, Table subreport_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- export_type -
- export_file -
- use_outdir -
- subreport_table -

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReportWithSubreports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR); position_table.destroy(); } }

### `tableExportCrystalReportWithSubreports`

```java
public static int tableExportCrystalReportWithSubreports( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, Table subreport_table, int bypass_logon) throws OException
```

Runs the specified Crystal Reports report_file and exports the output to the specified export_file in the format indicated by export_type. Active data is supplied to the report via the report_table. The subreport_table supplies active data to all subreports embedded in the main report. If export_file exists, it will be over written, else it will be created. If use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, the export_file string must contain a full path and filename. If use_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, the export file path is assumed to be the system default report directory and the export_file string should specify a filename only. Prerequisites: A Licensed Crystal Reports Installation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - A data table used as input to the Crystal report or a table with a single column of type COL_TYPE_ENUM.COL_TABLE, each row pointing to a data table. The second form is for supplying multiple tables to the main report (usually two tables linked by a key).
- report_file - The full path and filename of a Crystal active data report with embedded subreports (.rpt file).
- export_type - Crystal export type (CRYSTAL_EXPORT_TYPES.MS_EXCEL,HTML,CRYSTAL_EXPORT_TYPES.MS_WORD,CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS,CRYSTAL_EXPORT_TYPES.TAB_DELIM,CRYSTAL_EXPORT_TYPES.COMMA_DELIM,TEXT,CRYSTAL_EXPORT_TYPES.RICH_TEXT,IE2HTML,CRYSTAL_EXPORT_TYPES.NETSCAPE2HTML,CRYSTAL_EXPORT_TYPES.PDF,CRYSTAL_EXPORT_TYPES.EDITABLE_RTF,CRYSTAL_EXPORT_TYPES.XML,CRYSTAL_EXPORT_TYPES.RPTR,CRYSTAL_EXPORT_TYPES.EXCELWORKBOOK).
- export_file - The full path and filename of the export file if use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, or the export filename only if use_outdir =CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR. The filename should include its extension.
- use_outdir - A flag to indicate whether or not to use the system default report directory for the export file. A value of CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR indicates the default directory will not be used. A value of CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR indicates the default directory will be used.
- subreport_table - A table used to populate the subreports embedded in the main report. The subreport_table can have two forms. 1) It can be a single data table. This indicates that the main report only has a single subreport. 2) It can be a table with a single column of type COL_TYPE_ENUM.COL_TABLE where each row points to a table representing a separate sub-report. These rows can point to subreport data tables themselves or a table with a single column of type COL_TYPE_ENUM.COL_TABLE representing a subreport that requires multiple tables. The rows of subreport_table can be mixed, some being pointers to data tables and some being pointers to tables containing tables. NOTE: The data for multiple subreports is associated in order, from the top of the main report to the bottom (i.e. row one of subreport_table will be associated with the first subreport in the top-most section of the main report).
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReportWithSubreports

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, bypass_logon); position_table.destroy(); } }

### `tableExportCrystalReportWithSubreports`

```java
public static int tableExportCrystalReportWithSubreports( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, Table subreport_table, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table -
- report_file -
- export_type -
- export_file -
- use_outdir -
- subreport_table -
- param_table -

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReportWithSubreportsAndParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CRYSTAL_EXPORT_OPTIONS ReportDirUsage; CRYSTAL_EXPORT_TYPES ExportFileType; String ExportFilespec; String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportDirUsage = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; ExportFileType = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; ExportFilespec = "ExportedReport.rpt"; ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableExportCrystalReportWithSubreports(tblMainReport, ReportFilespec, ExportFileType, ExportFilespec, ReportDirUsage, tblSubReports, tblParameters); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }

### `tableExportCrystalReportWithSubreports`

```java
public static int tableExportCrystalReportWithSubreports( Table report_table, java.lang.String report_file, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_file, CRYSTAL_EXPORT_OPTIONS use_outdir, Table subreport_table, Table param_table, int bypass_logon) throws OException
```

Runs the specified Crystal Reports report_file and exports the output to the specified export_file in the format indicated by export_type. Active data is supplied to the report via the report_table. The subreport_table supplies active data to all subreports embedded in the main report. The first row of param_table supplies values to the Crystal parameter fields defined in the report. If export_file exists, it will be over written, else it will be created. If use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, the export_file string must contain a full path and filename. If use_outdir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, the export file path is assumed to be the system default report directory and the export_file string should specify a filename only. Prerequisites: A Licensed Crystal Reports Installation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - A data table used as input to the Crystal report or a table with a single column of type COL_TYPE_ENUM.COL_TABLE, each row pointing to a data table. The second form is for supplying multiple tables to the main report (usually two tables linked by a key).
- report_file - The full path and filename of a Crystal active data report with embedded subreports and parameter fields (.rpt file).
- export_type - Crystal export type (CRYSTAL_EXPORT_TYPES.MS_EXCEL,HTML,CRYSTAL_EXPORT_TYPES.MS_WORD,CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS,CRYSTAL_EXPORT_TYPES.TAB_DELIM,CRYSTAL_EXPORT_TYPES.COMMA_DELIM,TEXT,CRYSTAL_EXPORT_TYPES.RICH_TEXT,IE2HTML,CRYSTAL_EXPORT_TYPES.NETSCAPE2HTML,CRYSTAL_EXPORT_TYPES.PDF,CRYSTAL_EXPORT_TYPES.EDITABLE_RTF,CRYSTAL_EXPORT_TYPES.XML,CRYSTAL_EXPORT_TYPES.RPTR,CRYSTAL_EXPORT_TYPES.EXCELWORKBOOK).
- export_file - The full path and filename of the export file if use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, or the export filename only if use_outdir =CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR. The filename should include its extension.
- use_outdir - A flag to indicate whether or not to use the system default report directory for the export file. A value of CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR indicates the default directory will not be used. A value of CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR indicates the default directory will be used.
- subreport_table - A table used to populate the subreports embedded in the main report. The subreport_table can have two forms. 1) It can be a single data table. This indicates that the main report only has a single subreport. 2) It can be a table with a single column of type COL_TYPE_ENUM.COL_TABLE where each row points to a table representing a separate sub-report. These rows can point to subreport data tables themselves or a table with a single column of type COL_TYPE_ENUM.COL_TABLE representing a subreport that requires multiple tables. The rows of subreport_table can be mixed, some being pointers to data tables and some being pointers to tables containing tables. NOTE: The data for multiple subreports is associated in order, from the top of the main report to the bottom (i.e. row one of subreport_table will be associated with the first subreport in the top-most section of the main report).
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** TABLE_ExportCrystalReportWithSubreportsAndParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CRYSTAL_EXPORT_OPTIONS ReportDirUsage; CRYSTAL_EXPORT_TYPES ExportFileType; String ExportFilespec; String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportDirUsage = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; ExportFileType = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; ExportFilespec = "ExportedReport.rpt"; ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableExportCrystalReportWithSubreports(tblMainReport, ReportFilespec, ExportFileType, ExportFilespec, ReportDirUsage, tblSubReports, tblParameters, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }

### `printReport`

```java
public static int printReport(java.lang.String report_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name -

**Throws**
- OException

**AvsFunction:** CRYSTAL_PrintReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.printReport(report_name); if (retval == 1){ OConsole.oprint("\nCrystal Print Successful"); } else { OConsole.oprint("\nCrystal Print Failed"); } } }

### `printReport`

```java
public static int printReport(java.lang.String report_name, int bypass_logon) throws OException
```

Runs the specified crystal_report and prints it to the default printer. This function is only supported for Windows platforms. The function will not compile or run under any other platform. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name - The full path and filename of a Crystal report (.rpt file)
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** CRYSTAL_PrintReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.printReport(report_name, -1); if (retval == 1){ OConsole.oprint("\nCrystal Print Successful"); } else { OConsole.oprint("\nCrystal Print Failed"); } } }

### `printReport`

```java
public static int printReport(java.lang.String report_name, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name -
- param_table -

**Throws**
- OException

**AvsFunction:** CRYSTAL_PrintReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and Print It retval = Crystal.printReport(report_name, param_table); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Print Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Print Failed"); } } }

### `printReport`

```java
public static int printReport(java.lang.String report_name, Table param_table, int bypass_logon) throws OException
```

Runs the specified crystal_param_report and prints it to the default printer. The first row of param_table supplies values to the Crystal parameter fields defined in the report. This function is only supported for Windows platforms. The function will not compile or run under any other platform. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name - The full path and filename of a Crystal report with parameter fields (.rpt file)
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** CRYSTAL_PrintReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and Print It retval = Crystal.printReport(report_name, param_table, -1); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Print Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Print Failed"); } } }

### `printDynamicReport`

```java
public static int printDynamicReport( Table report_table) throws OException
```

Takes a memory table and prints a crystal report. The report is generated and formatted entirely in memory. No TTX or RPT file is required. All table Groupings and Sums will be displayed as are set in the memory table provided. Prerequisites: You must have a valid Crystal Reports 9 or higher installation. And further you must have a Crystal license which allows use of the Report Creation API. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - Formatted memory table containing data to display in the Cryatal Report.

**Throws**
- OException

**AvsFunction:** CRYSTAL_PrintDynamicReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_tbl = Table.tableNew(); DBaseTable.loadFromDbWithWhatWhere(party_tbl, "party"); party_tbl.colHide("long_name"); party_tbl.colHide("inputter_id"); party_tbl.colHide("authoriser_id"); party_tbl.colHide("party_version"); party_tbl.colHide("default_portfolio_id"); party_tbl.addGroupBy("int_ext"); party_tbl.addGroupBy("party_class"); party_tbl.setColFormatAsRef("int_ext", SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE); party_tbl.setColFormatAsRef("party_class", SHM_USR_TABLES_ENUM.PARTY_CLASS_TABLE); party_tbl.setColFormatAsDate("last_update", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); party_tbl.setColSumStatus("party_id", 1); party_tbl.setColSumStatus("party_status", 1); party_tbl.setColGroupSumStatus("party_id", 1); party_tbl.setColGroupSumStatus("party_status", 1); party_tbl.viewTable(); Crystal.printDynamicReport(party_tbl); party_tbl.destroy(); } }

### `viewReport`

```java
public static int viewReport(java.lang.String report_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name -

**Throws**
- OException

**AvsFunction:** CRYSTAL_ViewReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.viewReport(report_name); if (retval == 1){ OConsole.oprint("\nCrystal View Successful"); } else { OConsole.oprint("\nCrystal View Failed"); } } }

### `viewReport`

```java
public static int viewReport(java.lang.String report_name, int bypass_logon) throws OException
```

Runs the specified crystal_report and displays the outputting a viewing window. This function is only supported for Windows platforms. The function will not compile or run under any other platform. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name - The full path and filename of a Crystal report (.rpt file)
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** CRYSTAL_ViewReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.viewReport(report_name, -1); if (retval == 1){ OConsole.oprint("\nCrystal View Successful"); } else { OConsole.oprint("\nCrystal View Failed"); } } }

### `viewReport`

```java
public static int viewReport(java.lang.String report_name, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name -
- param_table -

**Throws**
- OException

**AvsFunction:** CRYSTAL_ViewReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and View It retval = Crystal.viewReport(report_name, param_table); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal View Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal View Failed"); } } }

### `viewReport`

```java
public static int viewReport(java.lang.String report_name, Table param_table, int bypass_logon) throws OException
```

Runs the specified crystal_param_report and displays the output in a viewing window. The first row of param_table supplies values to the Crystal parameter fields defined in the report. This function is only supported for Windows platforms. The function will not compile or run under any other platform. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name - The full path and filename of a Crystal report with parameter fields (.rpt file)
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** CRYSTAL_ViewReportWithParams

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and View It retval = Crystal.viewReport(report_name, param_table, -1); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal View Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal View Failed"); } } }

### `viewDynamicReport`

```java
public static int viewDynamicReport( Table report_table) throws OException
```

Takes a memory table and generates a crystal report in a window. The report is generated and formatted entirely in memory. No TTX or RPT file is required. All table Groupings and Sums will be displayed as are set in the memory table provided. Prerequisites: You must have a valid Crystal Reports 9 or higher installation. And further you must have a Crystal license which allows use of the Report Creation API. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - Formatted memory table containing data to display in the Cryatal Report.

**Throws**
- OException

**AvsFunction:** CRYSTAL_ViewDynamicReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_tbl = Table.tableNew(); DBaseTable.loadFromDbWithWhatWhere(party_tbl, "party"); party_tbl.colHide("long_name"); party_tbl.colHide("inputter_id"); party_tbl.colHide("authoriser_id"); party_tbl.colHide("party_version"); party_tbl.colHide("default_portfolio_id"); party_tbl.addGroupBy("int_ext"); party_tbl.addGroupBy("party_class"); party_tbl.setColFormatAsRef("int_ext", SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE); party_tbl.setColFormatAsRef("party_class", SHM_USR_TABLES_ENUM.PARTY_CLASS_TABLE); party_tbl.setColFormatAsDate("last_update", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); party_tbl.setColSumStatus("party_id", 1); party_tbl.setColSumStatus("party_status", 1); party_tbl.setColGroupSumStatus("party_id", 1); party_tbl.setColGroupSumStatus("party_status", 1); party_tbl.viewTable(); Crystal.viewDynamicReport(party_tbl); party_tbl.destroy(); } }

### `exportReport`

```java
public static int exportReport(java.lang.String report_name, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_name, CRYSTAL_EXPORT_OPTIONS use_outdir) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name -
- export_type -
- export_name -
- use_outdir -

**Throws**
- OException

**AvsFunction:** CRYSTAL_ExportReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_TYPES export_type; CRYSTAL_EXPORT_OPTIONS use_outdir; String export_file; String param_rpt_file; //Crystal with Parameters Table param_table; param_rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path+ filename export_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //use_outdir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename export_file = "C:/temp/STD_Test2.rpt"; param_table = Util.NULL_TABLE; retval = Crystal.exportReport(param_rpt_file, export_type, export_file, use_outdir, param_table); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Export Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Export Failed"); } } }

### `exportReport`

```java
public static int exportReport(java.lang.String report_name, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_name, CRYSTAL_EXPORT_OPTIONS use_outdir, int bypass_logon) throws OException
```

Runs the specified crystal_report and exports the output to the specified export_file in the format indicated by export_type. If export_file exists, it will be over written, else it will be created. If use_outdir= CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, the export_file string must contain a full path and filename. If use_outdir= CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, the export file path is assumed to be the system default report directory, and the export_file string should specify a filename only. This function is only supported for Windows platforms. The function will not compile or run under any other platform. * Typical exports types are: CRYSTAL_EXPORT_TYPES.MS_EXCEL,HTML,CRYSTAL_EXPORT_TYPES.MS_WORD,CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS,CRYSTAL_EXPORT_TYPES.TAB_DELIM,CRYSTAL_EXPORT_TYPES.COMMA_DELIM,TEXT,CRYSTAL_EXPORT_TYPES.RICH_TEXT,IE2HTML,CRYSTAL_EXPORT_TYPES.NETSCAPE2HTML,CRYSTAL_EXPORT_TYPES.PDF,CRYSTAL_EXPORT_TYPES.EDITABLE_RTF,CRYSTAL_EXPORT_TYPES.XML,CRYSTAL_EXPORT_TYPES.RPTR,CRYSTAL_EXPORT_TYPES.EXCELWORKBOOK See use_outdir_enumerations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name - The full path and filename of a Crystal report (.rpt file)
- export_type - Crystal export type
- export_name - The full path and filename of the export file if use_outdir= CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, or the export filename only if use_outdir=CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR. The filename should include its extension.
- use_outdir - A flag to indicate whether or not to use the system default report directory for the export file. A value of CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR indicates the default directory will not be used. A value of CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR indicates the default directory will be used.
- bypass_logon -

**Throws**
- OException

**AvsFunction:** CRYSTAL_ExportReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_TYPES export_type; CRYSTAL_EXPORT_OPTIONS use_outdir; String export_file; String param_rpt_file; //Crystal with Parameters Table param_table; param_rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path+ filename export_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //use_outdir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename export_file = "C:/temp/STD_Test2.rpt"; param_table = Util.NULL_TABLE; retval = Crystal.exportReport(param_rpt_file, export_type, export_file, use_outdir, param_table, -1); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Export Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Export Failed"); } } }

### `exportReport`

```java
public static int exportReport(java.lang.String report_name, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_name, CRYSTAL_EXPORT_OPTIONS use_outdir, Table param_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name -
- export_type -
- export_name -
- use_outdir -
- param_table -

**Throws**
- OException

**AvsFunction:** CRYSTAL_ExportReportWithParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_OPTIONS report_dir; CRYSTAL_EXPORT_TYPES cry_type; String cry_file, rpt_file; rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path + filename cry_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //report_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory report_dir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename cry_file = "C:/temp/STD_Test2.rpt"; retval = Crystal.exportReport(rpt_file, cry_type, cry_file, report_dir); if (retval == 1){ OConsole.oprint("\nCrystal Export Successful"); } else { OConsole.oprint("\nCrystal Export Failed"); } } }

### `exportReport`

```java
public static int exportReport(java.lang.String report_name, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_name, CRYSTAL_EXPORT_OPTIONS use_outdir, Table param_table, int bypass_logon) throws OException
```

Runs the specified crystal_param_report and exports the output to the specified export_file in the format indicated by export_type. The first row of param_table supplies values to the Crystal parameter fields defined in the report. If export_file exists, it will be over written, else it will be created. If use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, the export_file string must contain a full path and filename. If use_outdir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, the export file path is assumed to be the system default report directory, and the export_file string should specify a filename only. This function is only supported for Windows platforms. The function will not compile or run under any other platform. * Typical exports types are: CRYSTAL_EXPORT_TYPES.MS_EXCEL,HTML,CRYSTAL_EXPORT_TYPES.MS_WORD,CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS,CRYSTAL_EXPORT_TYPES.TAB_DELIM,CRYSTAL_EXPORT_TYPES.COMMA_DELIM,TEXT,CRYSTAL_EXPORT_TYPES.RICH_TEXT,IE2HTML,CRYSTAL_EXPORT_TYPES.NETSCAPE2HTML,CRYSTAL_EXPORT_TYPES.PDF,CRYSTAL_EXPORT_TYPES.EDITABLE_RTF,CRYSTAL_EXPORT_TYPES.XML,CRYSTAL_EXPORT_TYPES.RPTR,CRYSTAL_EXPORT_TYPES.EXCELWORKBOOK See use_outdir_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_name - The full path and filename of a Crystal report with parameter fields (.rpt file)
- export_type - Crystal export type
- export_name - The full path and filename of the export file if use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, or the export filename only if use_outdir =CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR. The filename should include its extension.
- use_outdir - A flag to indicate whether or not to use the system default report directory for the export file. A value of CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR indicates the default directory will not be used. A value of CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR indicates the default directory will be used.
- param_table - A table of values to populate the Crystal parameter fields defined in the report. Crystal will use only the values in the first row of param_table. The order and type of each column must correspond with the prompt order and field type of each Crystal parameter field.
- bypass_logon - An integer value to override AB_CRYSTAL_BYPASS_LOGON

**Throws**
- OException

**AvsFunction:** CRYSTAL_ExportReportWithParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_OPTIONS report_dir; CRYSTAL_EXPORT_TYPES cry_type; String cry_file, rpt_file; rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path + filename cry_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //report_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory report_dir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename cry_file = "C:/temp/STD_Test2.rpt"; retval = Crystal.exportReport(rpt_file, cry_type, cry_file, report_dir, -1); if (retval == 1){ OConsole.oprint("\nCrystal Export Successful"); } else { OConsole.oprint("\nCrystal Export Failed"); } } }

### `exportDynamicReport`

```java
public static int exportDynamicReport( Table report_table, CRYSTAL_EXPORT_TYPES export_type, java.lang.String export_name, CRYSTAL_EXPORT_OPTIONS use_outdir) throws OException
```

Takes a memory table and exports a crystal report to a file. The report is generated and formatted entirely in memory. No TTX or RPT file is required. All table Groupings and Sums will be displayed as are set in the memory table provided. Prerequisites: You must have a valid Crystal Reports 9 or higher installation. And further you must have a Crystal license which allows use of the Report Creation API. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- report_table - Formatted memory table containing data to display in the Cryatal Report.
- export_type - Export File Type (CRYSTAL_EXPORT_TYPES.MS_EXCEL, HTML, CRYSTAL_EXPORT_TYPES.MS_WORD, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, CRYSTAL_EXPORT_TYPES.TAB_DELIM, CRYSTAL_EXPORT_TYPES.COMMA_DELIM, TEXT, CRYSTAL_EXPORT_TYPES.RICH_TEXT, IE2HTML, CRYSTAL_EXPORT_TYPES.NETSCAPE2HTML,CRYSTAL_EXPORT_TYPES.PDF,CRYSTAL_EXPORT_TYPES.EDITABLE_RTF,CRYSTAL_EXPORT_TYPES.XML,CRYSTAL_EXPORT_TYPES.RPTR,CRYSTAL_EXPORT_TYPES.EXCELWORKBOOK)
- export_name - Desination filespec.
- use_outdir - Use outdir (CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR)

**Throws**
- OException

**AvsFunction:** CRYSTAL_ExportDynamicReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_tbl; party_tbl = Table.tableNew(); DBaseTable.loadFromDbWithWhatWhere(party_tbl, "party"); party_tbl.colHide("long_name"); party_tbl.colHide("inputter_id"); party_tbl.colHide("authoriser_id"); party_tbl.colHide("party_version"); party_tbl.colHide("default_portfolio_id"); party_tbl.addGroupBy("int_ext"); party_tbl.addGroupBy("party_class"); party_tbl.setColFormatAsRef("int_ext", SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE); party_tbl.setColFormatAsRef("party_class", SHM_USR_TABLES_ENUM.PARTY_CLASS_TABLE); party_tbl.setColFormatAsDate("last_update", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); party_tbl.setColSumStatus("party_id", 1); party_tbl.setColSumStatus("party_status", 1); party_tbl.setColGroupSumStatus("party_id", 1); party_tbl.setColGroupSumStatus("party_status", 1); party_tbl.viewTable(); Crystal.exportDynamicReport(party_tbl, CRYSTAL_EXPORT_TYPES.PDF, "party_tbl.pdf", CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR); party_tbl.destroy(); } }

### `runTaskById`

```java
public static int runTaskById(int task_id) throws OException
```

This function executes a saved Crystal Task specified by task_id. Crystal Tasks are configurations for reports that utilize Crystal Reports, and saved through the Crystal Reports window. This function is only supported for Windows platforms. The function will not compile or run under any other platform. This function is only supported for use with Seagate Crystal Reports properly configured on the client machine. This function mimics the functionality of the Crystal Reports window. The Crystal Reports window allows users the ability to save Crystal Task definitions and Run Crystal Task definitions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_id - The task id of a saved Crystal Task(crystal_task_def.task_id)

**Throws**
- OException

**AvsFunction:** CRYSTAL_RunTaskById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Run the Saved 'Credit Usage Report' Crystal Task by Id int crystal_task_id = 20001; int retval = Crystal.runTaskById(crystal_task_id); if (retval != 1){ OConsole.oprint("\nCrystal Task Id " + crystal_task_id + " failed"); } } }

### `runTaskByName`

```java
public static int runTaskByName(java.lang.String task_name) throws OException
```

This function executes a saved Crystal Task specified by task_name. Crystal Tasks are configurations for reports that utilize Crystal Reports, and saved through the Crystal Reports window. This function is only supported for Windows platforms. The function will not compile or run under any other platform. This function is only supported for use with Seagate Crystal Reports properly configured on the client machine. This function mimics the functionality of the Crystal Reports window. The Crystal Reports window allows users the ability to save Crystal Task definitions and Run Crystal Task definitions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The name of a saved Crystal Task(crystal_task_def.name).

**Throws**
- OException

**AvsFunction:** CRYSTAL_RunTaskByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Run the Saved 'Credit Usage Report' Crystal Task String crystal_task_name = "Credit Usage Report"; int retval = Crystal.runTaskByName(crystal_task_name); if (retval != 1){ OConsole.oprint("\nCrystal Task " + crystal_task_name + " failed"); } } }

### `getRptDir`

```java
public static java.lang.String getRptDir() throws OException
```

This function returns the location of the AB_CRYSTAL_DIR environment variable. The environment variable can be set to the location of the Crystal Report Template files. This location can then be used in functions such as CYSTAL_ViewReport. The getRptDir function is typically used to retrieve the location of template files specified by the AB_CRYSTAL_DIR environment variable. Prerequisites: The AB_CRYSTAL_DIR environment variable must be set. This function is only supported for Windows platforms. The function will not compile or run under any other platform. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CRYSTAL_GetRptDir

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Retrieve the location of Report1.rpt String crystal_rpt_path = Crystal.getRptDir(); String crystal_rpt_name = "Report1.rpt"; String crystal_full_path_name = crystal_rpt_path + crystal_rpt_name; OConsole.oprint(crystal_full_path_name); Crystal.viewReport(crystal_full_path_name); } }

### `importTemplateFileToDB`

```java
public static int importTemplateFileToDB(java.lang.String source_file) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_file -

**Throws**
- OException

**AvsFunction:** CRYSTAL_ImportTemplateFileToDB

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt"); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); } }

### `importTemplateFileToDB`

```java
public static int importTemplateFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path) throws OException
```

Imports Crystal Report template files into the database and allows them to be browsed, exported, and deleted via the Directory Manager window. Existing Crystal Report functions, such as tableViewCrystalReport , now recognize files stored on the file system as well as files stored in the database. Once stored these templates can be exported or deleted. See also CRYSTAL_ExportTemplateFileFromDb and CRYSTAL_DeleteTemplateFileFromDb. Security: Security Privilege 11060 is required to run the importTemplateFileToDB function. Any Crystal function that takes the location of the report template as a parameter needs to now know where to get the report from. If the path starts with "/Crystal", then assume that the report template is coming from Dir Node. If so, retrieve it and save it to a temporary location on the file system prior to calling the Crystal function GUI: Window: Directory Manager--> Menu: File/Import Crystal Template MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_file - The location of the Crystal Report Template file on the file system. This parameter must include the full path and filename of the Crystal Report template.
- dest_dir_node_path - Optional parameter that describes the destination path in the Directory Manager system. This is the location where the imported template file will be stored for future reference. This value must begin with "/Crystal", and defaults to "/Crystal" if no value is supplied.

**Throws**
- OException

**AvsFunction:** CRYSTAL_ImportTemplateFileToDB

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt", "/Crystal/Site"); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); } }

### `exportTemplateFileFromDB`

```java
public static int exportTemplateFileFromDB(java.lang.String dir_node_location, java.lang.String dest_file) throws OException
```

Exports Crystal Report template files from the database to a disk file. See also CRYSTAL_ImportTemplateFileFromDB and CRYSTAL_DeleteTemplateFileFromDb Security Privilege 11062 is required to run the CRYSTAL_ExportTemplateFileToDB function. Any Crystal function that takes the location of the report template as a parameter needs to now know where to get the report from. If the path starts with "/Crystal", then assume that the report template is coming from Dir Node. If so, retrieve it and save it to a temporary location on the file system prior to calling the Crystal function GUI: Window: Directory Manager -->Menu: File/Export Crystal Template MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dir_node_location - The location of the Crystal Report Template in the Directory Manager System of the database which should be exported. This value must begin with "/Crystal".
- dest_file - The location to save the Crystal Report Template file on the file system. This parameter must include the full path and filename of the Crystal Report template.

**Throws**
- OException

**AvsFunction:** CRYSTAL_ExportTemplateFileFromDB

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt", "/Crystal/Site"); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); Crystal.exportTemplateFileFromDB("/Crystal/Site/EDOReport.rpt", "C:\\Crystal\\Templates\\EDOReport.rpt"); Crystal.deleteTemplateFileFromDB("/Crystal/Site/EDOReport.rpt"); } }

### `deleteTemplateFileFromDB`

```java
public static int deleteTemplateFileFromDB(java.lang.String dir_node_location) throws OException
```

Deletes Previously Imported Crystal Report Template files from the database. See importTemplateFileToDB for more information. Security Privilege 11061 is required to run the deleteTemplateFileFromDB function. Any Crystal function that takes the location of the report template as a parameter needs to now know where to get the report from. If the path starts with "/Crystal", then assume that the report template is coming from Dir Node. If so, retrieve it and save it to a temporary location on the file system prior to calling the Crystal function GUI: Window: Directory Manager-->Menu: File blotter Right Click context menu Delete. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dir_node_location - The location of the Crystal Report Template in the Directory Manager System in the database which should be deleted. This value must begin with "/Crystal".

**Throws**
- OException

**AvsFunction:** CRYSTAL_DeleteTemplateFileFromDB

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt", "/Crystal/Site" ); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); Crystal.deleteTemplateFileFromDB("/Crystal/Site/EDOReport.rpt"); } }

### `printTableToCrystalXsd`

```java
public static int printTableToCrystalXsd( Table table, java.lang.String fname) throws OException
```

Creates the specified xsd file that describes the structure of the table in the format required by Crystal. XSD files are used when developing Crystal active data reports to define the structure of the expected active data input. If the file exists, it will be over written, else it will be created. if filename is not an absolute pathname, then it will save the specified filename in the current reports subdiretory. This is the directory specified in AB_OUTDIR, plus an addition subdiretcory named after todays date. If the filename is missing an extension, the output will have extension "xsd". MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- table - Table
- fname - Output filename. If filename is not an absolute pathname, then it will save the specified filename in the current reports subdiretory. This is the directory specified in AB_OUTDIR, plus an addition subdiretcory named after todays date.

**Returns:** OLF_RETURN_SUCCEED Throws OException on failure

**Throws**
- OException - Throws OException on failure. This can occur if the table is invalid or has no columns, or if the filename is invalid.

**AvsFunction:** TABLE_PrintTableToCrystalXsd

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TablePrintToXSD implements IScript { public void execute(IContainerContext context) throws OException { Table t = Table.tableNew(""); try { t.addCol("colInt1", COL_TYPE_ENUM.COL_INT); t.addCol("colStr1", COL_TYPE_ENUM.COL_STRING); t.addCol("colDate1", COL_TYPE_ENUM.COL_DATE); t.addCol("colDateTime1", COL_TYPE_ENUM.COL_DATE_TIME); t.addCol("colDbl1", COL_TYPE_ENUM.COL_DOUBLE); Crystal.printTableToCrystalXsd(t, "c:\\testXSDfile"); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name); if (retval == 1){ main_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name, -1); if (retval == 1){ main_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name, param_table); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and Print It retval = Crystal.tablePrintCrystalReport(main_table, report_name, param_table, -1); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String rpt_file; Table tblMainReport, tblDetailSubReport, tblPageFooterSubReport, tblSubReports; int retval; // Setup Main Report tblMainReport = Table.tableNew("Main Report"); tblMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblMainReport.addNumRows(3); tblMainReport.setInt("id_column", 1, 20001); tblMainReport.setString("short_name", 1, "Name One"); tblMainReport.setString("desciption", 1, "Full Description of Name One"); tblMainReport.setInt("id_column", 2, 20002); tblMainReport.setString("short_name", 2, "Name Two"); tblMainReport.setString("desciption", 2, "Full Description of Name Two"); tblMainReport.setInt("id_column", 3, 20003); tblMainReport.setString("short_name", 3, "Name Three"); tblMainReport.setString("desciption", 3, "Full Description of Name Three"); //Setup SubReports tblDetailSubReport = Table.tableNew("Detail SubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("PageFooter SubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); //Setup SubReport Table and Add Subreports to it tblSubReports = Table.tableNew("Sub Reports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(2); tblSubReports.setTable("table_col", 1, tblDetailSubReport); tblSubReports.setTable("table_col", 2, tblPageFooterSubReport); rpt_file = "C:/Temp/STD_TEST.rpt"; tblMainReport.viewTable(); tblSubReports.viewTable(); retval = Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, rpt_file, tblSubReports); if (retval == 1){ OConsole.oprint("\nTABLE Crystal Print w\\Subreports Successful"); } else { OConsole.oprint("\nTABLE Crystal Print w\\Subreports Failed"); } // Destroy top-level tables(note: destroying parent tables also destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblPageHeaderSubReportHolder; Table tblDetailSubReport; Table tblPageFooterSubReport; Table tblSubReports; String ReportFilespec; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblPageHeaderSubReportHolder; Table tblDetailSubReport; Table tblPageFooterSubReport; Table tblSubReports; Table param_table = Util.NULL_TABLE; String ReportFilespec; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports,param_table); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblPageHeaderSubReportHolder; Table tblDetailSubReport; Table tblPageFooterSubReport; Table tblSubReports; Table param_table = Util.NULL_TABLE; String ReportFilespec; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tablePrintCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, param_table, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "tran_num, deal_tracking_num, position, proceeds", "ab_tran", "deal_tracking_num > 20000"); // export the table schema to file called "c:/crystal/Ttxfile.ttx" // table.printTableToTtx("c:/crystal/Ttxfile.ttx"); // ****************************************************************** // Use TABLE_PrintTableToTtx (as above) to get the required ttx file. // Follow the guidelines in HowToUseTtxFile.txt to create a report // using the fields in the ttx file. Once the report is created, // calling Crystal.tableViewCrystalReport would populate the report with // data in 'table' and bring up a Crystal Report Viewer on the screen. // ****************************************************************** Crystal.tableViewCrystalReport(table, "c:/JuMaiscript/OpenJVSSampleScript/Crystal Reports/Ttxfile.rpt"); table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "tran_num, deal_tracking_num, position, proceeds", "ab_tran", "deal_tracking_num > 20000"); // export the table schema to file called "c:/crystal/Ttxfile.ttx" // table.printTableToTtx("c:/crystal/Ttxfile.ttx"); // ****************************************************************** // Use TABLE_PrintTableToTtx (as above) to get the required ttx file. // Follow the guidelines in HowToUseTtxFile.txt to create a report // using the fields in the ttx file. Once the report is created, // calling Crystal.tableViewCrystalReport would populate the report with // data in 'table' and bring up a Crystal Report Viewer on the screen. // ****************************************************************** Crystal.tableViewCrystalReport(table, "c:/JuMaiscript/OpenJVSSampleScript/Crystal Reports/Ttxfile.rpt", -1); table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and View It retval = Crystal.tableViewCrystalReport(main_table, report_name, param_table); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table main_table, param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Main Table main_table = Table.tableNew("Main Table"); main_table.addCols("I(tran_num), S(start_date), S(end_date), S(trader), I(party_id) F(profit)"); //Transaction 1 main_table.addRow(); main_table.setInt("tran_num", 1, 20005); main_table.setString("start_date", 1, "01/05/2008"); main_table.setString("end_date", 1, "01/31/2008"); main_table.setString("trader", 1, "administrator"); main_table.setInt("party_id", 1, 20152); main_table.setDouble("profit", 1, 1500896.98); //Transaction 2 main_table.addRow(); main_table.setInt("tran_num", 2, 20006); main_table.setString("start_date", 2, "02/01/2008"); main_table.setString("end_date", 2, "02/31/2008"); main_table.setString("trader", 2, "trader5"); main_table.setInt("party_id", 2, 20153); main_table.setDouble("profit", 2, -152465.86); main_table.setColFormatAsDouble("profit", 15, 2); main_table.sum(); main_table.viewTable(); //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2008"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //No Records Flag param_table.viewTable(); //Run Crystal and View It retval = Crystal.tableViewCrystalReport(main_table, report_name, param_table, -1); if (retval == 1){ main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Successful"); } else { main_table.destroy(); param_table.destroy(); OConsole.oprint("\nTable Crystal View Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, tblParameters); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableViewCrystalReportWithSubreports(tblMainReport, ReportFilespec, tblSubReports, tblParameters, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR); position_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, bypass_logon); position_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; Table query_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path, query_table); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, query_table); query_table.destroy(); position_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; int bypass_logon = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; Table query_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path, query_table); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR, query_table, bypass_logon); query_table.destroy(); position_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date = 0; int day; int stop_date = 1; int stop_time = 1; int start_time = 0; int tmp_start_date; int tmp_start_time; int tmp_stop_date; int tmp_stop_time; int DAY_01_COL_NUM = 0; int total_seconds; int buy_sell = 0; int col_num; int position_row = 0; double total_volume = 0; double schedule_rate = 0; final double SECONDS_IN_HOUR = 3600; final double SECONDS_IN_DAY = 86400; String crystal_path; String report_name; String full_path; Table position_table = Util.NULL_TABLE; ODateTime dt_start = ODateTime.dtNew(); ODateTime dt_stop = ODateTime.dtNew(); for (day = start_date; day <= stop_date; day++){ tmp_start_date = day; if (day != start_date){ tmp_start_time = 0; } else { tmp_start_time = start_time; } tmp_stop_date = day + 1; tmp_stop_time = 0; if (day == stop_date && stop_time != SECONDS_IN_DAY){ tmp_stop_date = stop_date; tmp_stop_time = stop_time; } // convert tmp_start_date & tmp_stop_date to GMT and use those dates instead dt_start.setDateTime(tmp_start_date, tmp_start_time); dt_stop.setDateTime(tmp_stop_date, tmp_stop_time); total_seconds = dt_start.computeTotalSecondsInGMTDateRange (dt_stop); total_volume = schedule_rate * (total_seconds / SECONDS_IN_HOUR); if (buy_sell == BUY_SELL_ENUM.SELL.toInt()){ total_volume = total_volume * -1; } col_num = day - OCalendar.getSOM (day) + DAY_01_COL_NUM; total_volume = total_volume + position_table.getDouble(col_num, position_row); position_table.setDouble(col_num, position_row, total_volume); } crystal_path = Crystal.getRptDir(); report_name = "STD_Crystal_PWR_Daily_Positions.rpt"; full_path = crystal_path + "/" + report_name; Crystal.tableViewCrystalReport (position_table, full_path); Crystal.tableExportCrystalReport (position_table, full_path, CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS, report_name, CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR); position_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CRYSTAL_EXPORT_OPTIONS ReportDirUsage; CRYSTAL_EXPORT_TYPES ExportFileType; String ExportFilespec; String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportDirUsage = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; ExportFileType = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; ExportFilespec = "ExportedReport.rpt"; ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableExportCrystalReportWithSubreports(tblMainReport, ReportFilespec, ExportFileType, ExportFilespec, ReportDirUsage, tblSubReports, tblParameters); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CRYSTAL_EXPORT_OPTIONS ReportDirUsage; CRYSTAL_EXPORT_TYPES ExportFileType; String ExportFilespec; String ReportFilespec; Table tblOneMainReport; Table tblTwoMainReport; Table tblMainReport; Table tblOnePageHeaderSubReport; Table tblTwoPageHeaderSubReport; Table tblDetailSubReport; Table tblPageHeaderSubReportHolder; Table tblPageFooterSubReport; Table tblSubReports; Table tblParameters; int bypass_logon = 0; // Setup Main Report Data Tables and Holder Table tblOneMainReport = Table.tableNew("tblOneMainReport"); tblOneMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblOneMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addCol("desciption", COL_TYPE_ENUM.COL_STRING); tblOneMainReport.addNumRows(3); tblOneMainReport.setInt("id_column", 1, 20001); tblOneMainReport.setString("short_name", 1, "Name One"); tblOneMainReport.setString("desciption", 1, "Full Description of Name One"); tblOneMainReport.setInt("id_column", 2, 20002); tblOneMainReport.setString("short_name", 2, "Name Two"); tblOneMainReport.setString("desciption", 2, "Full Description of Name Two"); tblOneMainReport.setInt("id_column", 3, 20003); tblOneMainReport.setString("short_name", 3, "Name Three"); tblOneMainReport.setString("desciption", 3, "Full Description of Name Three"); tblTwoMainReport = Table.tableNew("tblTwoMainReport"); tblTwoMainReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblTwoMainReport.addCol("short_name", COL_TYPE_ENUM.COL_STRING); tblTwoMainReport.addNumRows(2); tblTwoMainReport.setInt("id_column", 1, 20001); tblTwoMainReport.setString("short_name", 1, "Looked up value for 20001"); tblTwoMainReport.setInt("id_column", 2, 20002); tblTwoMainReport.setString("short_name", 2, "Looked up value for 20002"); tblMainReport = Table.tableNew("tblMainReport"); tblMainReport.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblMainReport.addNumRows(2); tblMainReport.setTable("table_col", 1, tblOneMainReport); tblMainReport.setTable("table_col", 2, tblTwoMainReport); // Setup sub-report Data Tables and Holder Tables tblOnePageHeaderSubReport = Table.tableNew("tblOnePageHeaderSubReport"); tblOnePageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("id_b", COL_TYPE_ENUM.COL_INT); tblOnePageHeaderSubReport.addCol("param", COL_TYPE_ENUM.COL_STRING); tblOnePageHeaderSubReport.addNumRows(2); tblOnePageHeaderSubReport.setInt("id_a", 1, 9001); tblOnePageHeaderSubReport.setInt("id_b", 1, 333); tblOnePageHeaderSubReport.setString("param", 1, "Primary"); tblOnePageHeaderSubReport.setInt("id_a", 2, 9002); tblOnePageHeaderSubReport.setInt("id_b", 2, 334); tblOnePageHeaderSubReport.setString("param", 2, "Secondary"); tblTwoPageHeaderSubReport = Table.tableNew("tblTwoPageHeaderSubReport"); tblTwoPageHeaderSubReport.addCol("id_a", COL_TYPE_ENUM.COL_INT); tblTwoPageHeaderSubReport.addCol("link_name", COL_TYPE_ENUM.COL_STRING); tblTwoPageHeaderSubReport.addNumRows(2); tblTwoPageHeaderSubReport.setInt("id_a", 1, 9001); tblTwoPageHeaderSubReport.setString("link_name", 1, "Looked up value for 9001"); tblTwoPageHeaderSubReport.setInt("id_a", 2, 9002); tblTwoPageHeaderSubReport.setString("link_name", 2, "Looked up value for 9002"); tblPageHeaderSubReportHolder = Table.tableNew("tblPageHeaderSubReportHolder"); tblPageHeaderSubReportHolder.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblPageHeaderSubReportHolder.addNumRows(2); tblPageHeaderSubReportHolder.setTable("table_col", 1, tblOnePageHeaderSubReport); tblPageHeaderSubReportHolder.setTable("table_col", 2, tblTwoPageHeaderSubReport); tblDetailSubReport = Table.tableNew("tblDetailSubReport"); tblDetailSubReport.addCol("id_column", COL_TYPE_ENUM.COL_INT); tblDetailSubReport.addCol("name", COL_TYPE_ENUM.COL_STRING); tblDetailSubReport.addNumRows(2); tblDetailSubReport.setInt("id_column", 1, 20001); tblDetailSubReport.setString("name", 1, "Steven Personnel"); tblDetailSubReport.setInt("id_column", 2, 20002); tblDetailSubReport.setString("name", 2, "Arun Personnel"); tblPageFooterSubReport = Table.tableNew("tblPageFooterSubReport"); tblPageFooterSubReport.addCol("id_c", COL_TYPE_ENUM.COL_INT); tblPageFooterSubReport.addCol("name_c", COL_TYPE_ENUM.COL_STRING); tblPageFooterSubReport.addNumRows(3); tblPageFooterSubReport.setInt("id_c", 1, 2222); tblPageFooterSubReport.setString("name_c", 1, "Name for 2222"); tblPageFooterSubReport.setInt("id_c", 2, 3333); tblPageFooterSubReport.setString("name_c", 2, "Name for 3333"); tblPageFooterSubReport.setInt("id_c", 3, 4444); tblPageFooterSubReport.setString("name_c", 3, "Name for 4444"); tblSubReports = Table.tableNew("tblSubReports"); tblSubReports.addCol("table_col", COL_TYPE_ENUM.COL_TABLE); tblSubReports.addNumRows(3); tblSubReports.setTable("table_col", 1, tblPageHeaderSubReportHolder); tblSubReports.setTable("table_col", 2, tblDetailSubReport); tblSubReports.setTable("table_col", 3, tblPageFooterSubReport); tblParameters = Table.tableNew("tblParameters"); tblParameters.addCol("report_title", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString("report_title", 1, "Example Report Title"); ReportDirUsage = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; ExportFileType = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; ExportFilespec = "ExportedReport.rpt"; ReportFilespec = "C:\\Crystal Reports\\MultiSubReports.rpt"; Crystal.tableExportCrystalReportWithSubreports(tblMainReport, ReportFilespec, ExportFileType, ExportFilespec, ReportDirUsage, tblSubReports, tblParameters, bypass_logon); // Destroy top-level tables (note: Destroys child tables). tblMainReport.destroy(); tblSubReports.destroy(); tblParameters.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.printReport(report_name); if (retval == 1){ OConsole.oprint("\nCrystal Print Successful"); } else { OConsole.oprint("\nCrystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.printReport(report_name, -1); if (retval == 1){ OConsole.oprint("\nCrystal Print Successful"); } else { OConsole.oprint("\nCrystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and Print It retval = Crystal.printReport(report_name, param_table); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Print Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and Print It retval = Crystal.printReport(report_name, param_table, -1); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Print Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Print Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_tbl = Table.tableNew(); DBaseTable.loadFromDbWithWhatWhere(party_tbl, "party"); party_tbl.colHide("long_name"); party_tbl.colHide("inputter_id"); party_tbl.colHide("authoriser_id"); party_tbl.colHide("party_version"); party_tbl.colHide("default_portfolio_id"); party_tbl.addGroupBy("int_ext"); party_tbl.addGroupBy("party_class"); party_tbl.setColFormatAsRef("int_ext", SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE); party_tbl.setColFormatAsRef("party_class", SHM_USR_TABLES_ENUM.PARTY_CLASS_TABLE); party_tbl.setColFormatAsDate("last_update", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); party_tbl.setColSumStatus("party_id", 1); party_tbl.setColSumStatus("party_status", 1); party_tbl.setColGroupSumStatus("party_id", 1); party_tbl.setColGroupSumStatus("party_status", 1); party_tbl.viewTable(); Crystal.printDynamicReport(party_tbl); party_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.viewReport(report_name); if (retval == 1){ OConsole.oprint("\nCrystal View Successful"); } else { OConsole.oprint("\nCrystal View Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String report_name = "c:/temp/STD_Test.rpt"; retval = Crystal.viewReport(report_name, -1); if (retval == 1){ OConsole.oprint("\nCrystal View Successful"); } else { OConsole.oprint("\nCrystal View Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and View It retval = Crystal.viewReport(report_name, param_table); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal View Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal View Failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table param_table; String report_name = "c:/temp/STD_Test.rpt"; //Crystal Report with Parameters //Setup Param Table param_table = Table.tableNew("Param Table"); param_table.addCols("S(title), S(date), S(user), S(report), I(flag)"); param_table.addRow(); param_table.setString("title", 1, "TEST REPORT"); param_table.setString("date", 1, "05/01/2009"); param_table.setString("user", 1, "JSmith"); param_table.setString("report", 1, "STD_Test.rpt"); param_table.setInt("flag", 1, 0); //Run Crystal and View It retval = Crystal.viewReport(report_name, param_table, -1); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal View Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal View Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_tbl = Table.tableNew(); DBaseTable.loadFromDbWithWhatWhere(party_tbl, "party"); party_tbl.colHide("long_name"); party_tbl.colHide("inputter_id"); party_tbl.colHide("authoriser_id"); party_tbl.colHide("party_version"); party_tbl.colHide("default_portfolio_id"); party_tbl.addGroupBy("int_ext"); party_tbl.addGroupBy("party_class"); party_tbl.setColFormatAsRef("int_ext", SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE); party_tbl.setColFormatAsRef("party_class", SHM_USR_TABLES_ENUM.PARTY_CLASS_TABLE); party_tbl.setColFormatAsDate("last_update", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); party_tbl.setColSumStatus("party_id", 1); party_tbl.setColSumStatus("party_status", 1); party_tbl.setColGroupSumStatus("party_id", 1); party_tbl.setColGroupSumStatus("party_status", 1); party_tbl.viewTable(); Crystal.viewDynamicReport(party_tbl); party_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_TYPES export_type; CRYSTAL_EXPORT_OPTIONS use_outdir; String export_file; String param_rpt_file; //Crystal with Parameters Table param_table; param_rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path+ filename export_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //use_outdir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename export_file = "C:/temp/STD_Test2.rpt"; param_table = Util.NULL_TABLE; retval = Crystal.exportReport(param_rpt_file, export_type, export_file, use_outdir, param_table); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Export Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Export Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_TYPES export_type; CRYSTAL_EXPORT_OPTIONS use_outdir; String export_file; String param_rpt_file; //Crystal with Parameters Table param_table; param_rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path+ filename export_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //use_outdir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory use_outdir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename export_file = "C:/temp/STD_Test2.rpt"; param_table = Util.NULL_TABLE; retval = Crystal.exportReport(param_rpt_file, export_type, export_file, use_outdir, param_table, -1); if (retval == 1){ param_table.destroy(); OConsole.oprint("\nCrystal Export Successful"); } else { param_table.destroy(); OConsole.oprint("\nCrystal Export Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_OPTIONS report_dir; CRYSTAL_EXPORT_TYPES cry_type; String cry_file, rpt_file; rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path + filename cry_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //report_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory report_dir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename cry_file = "C:/temp/STD_Test2.rpt"; retval = Crystal.exportReport(rpt_file, cry_type, cry_file, report_dir); if (retval == 1){ OConsole.oprint("\nCrystal Export Successful"); } else { OConsole.oprint("\nCrystal Export Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; CRYSTAL_EXPORT_OPTIONS report_dir; CRYSTAL_EXPORT_TYPES cry_type; String cry_file, rpt_file; rpt_file = "C:/temp/STD_Test.rpt"; //Requires full file path + filename cry_type = CRYSTAL_EXPORT_TYPES.CRYSTAL_REPORTS; //report_dir = CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR; //Use default report directory report_dir = CRYSTAL_EXPORT_OPTIONS.NO_REPORT_DIR; //cry_file will have full path + filename cry_file = "C:/temp/STD_Test2.rpt"; retval = Crystal.exportReport(rpt_file, cry_type, cry_file, report_dir, -1); if (retval == 1){ OConsole.oprint("\nCrystal Export Successful"); } else { OConsole.oprint("\nCrystal Export Failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_tbl; party_tbl = Table.tableNew(); DBaseTable.loadFromDbWithWhatWhere(party_tbl, "party"); party_tbl.colHide("long_name"); party_tbl.colHide("inputter_id"); party_tbl.colHide("authoriser_id"); party_tbl.colHide("party_version"); party_tbl.colHide("default_portfolio_id"); party_tbl.addGroupBy("int_ext"); party_tbl.addGroupBy("party_class"); party_tbl.setColFormatAsRef("int_ext", SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE); party_tbl.setColFormatAsRef("party_class", SHM_USR_TABLES_ENUM.PARTY_CLASS_TABLE); party_tbl.setColFormatAsDate("last_update", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); party_tbl.setColSumStatus("party_id", 1); party_tbl.setColSumStatus("party_status", 1); party_tbl.setColGroupSumStatus("party_id", 1); party_tbl.setColGroupSumStatus("party_status", 1); party_tbl.viewTable(); Crystal.exportDynamicReport(party_tbl, CRYSTAL_EXPORT_TYPES.PDF, "party_tbl.pdf", CRYSTAL_EXPORT_OPTIONS.USE_REPORT_DIR); party_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Run the Saved 'Credit Usage Report' Crystal Task by Id int crystal_task_id = 20001; int retval = Crystal.runTaskById(crystal_task_id); if (retval != 1){ OConsole.oprint("\nCrystal Task Id " + crystal_task_id + " failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Run the Saved 'Credit Usage Report' Crystal Task String crystal_task_name = "Credit Usage Report"; int retval = Crystal.runTaskByName(crystal_task_name); if (retval != 1){ OConsole.oprint("\nCrystal Task " + crystal_task_name + " failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Retrieve the location of Report1.rpt String crystal_rpt_path = Crystal.getRptDir(); String crystal_rpt_name = "Report1.rpt"; String crystal_full_path_name = crystal_rpt_path + crystal_rpt_name; OConsole.oprint(crystal_full_path_name); Crystal.viewReport(crystal_full_path_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt"); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt", "/Crystal/Site"); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt", "/Crystal/Site"); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); Crystal.exportTemplateFileFromDB("/Crystal/Site/EDOReport.rpt", "C:\\Crystal\\Templates\\EDOReport.rpt"); Crystal.deleteTemplateFileFromDB("/Crystal/Site/EDOReport.rpt"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Crystal.importTemplateFileToDB("C:\\Crystal\\Templates\\EDOReport.rpt", "/Crystal/Site" ); Crystal.viewReport("/Crystal/Site/EDOReport.rpt"); Crystal.deleteTemplateFileFromDB("/Crystal/Site/EDOReport.rpt"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TablePrintToXSD implements IScript { public void execute(IContainerContext context) throws OException { Table t = Table.tableNew(""); try { t.addCol("colInt1", COL_TYPE_ENUM.COL_INT); t.addCol("colStr1", COL_TYPE_ENUM.COL_STRING); t.addCol("colDate1", COL_TYPE_ENUM.COL_DATE); t.addCol("colDateTime1", COL_TYPE_ENUM.COL_DATE_TIME); t.addCol("colDbl1", COL_TYPE_ENUM.COL_DOUBLE); Crystal.printTableToCrystalXsd(t, "c:\\testXSDfile"); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

## Provenance

Embedded pages: `Crystal.html`, `Crystal_1.html`
