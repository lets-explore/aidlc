# Report

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Report extends java.lang.Object`

This class provides functionality for generating simple text reports

## Constructors

### `Report`

```java
public Report()
```

No description documented.

## Methods

### `reportStart`

```java
public static void reportStart(java.lang.String fname, java.lang.String title) throws OException
```

Opens a report file with the specified filename and title. 'filename' should not include the path.

**Parameters**
- fname - The name of the report file.
- title - The name of the report.

**Throws**
- OException

**AvsFunction:** TABLE_ReportStart

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Util.NULL_TABLE; String filename = "", reporttitle = "", bunit_aux = "", date_string = "", tabletitle; // Assume you have populated some data into the // table output, now you want to OConsole.oprint report. if(output.getNumRows() != 0){ Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string; output.setTableTitle( tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); } else { output.hideTitles(); //suppress titles for blank output Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string + "\n\nNo Amended Validated Trades to report"; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); output.showTitles(); //restore titles for next biz unit } // purge the tables createdfor this report output.destroy(); } }

### `printTableToReport`

```java
public static void printTableToReport( Table table, REPORT_ADD_ENUM new_page) throws OException
```

Writes the table to the report created by reportStart using the position associated with new_page. See the report_pages enumerations group.

**Parameters**
- table - The table variable to print.
- new_page - The report page enumeration. Can use the enumerations: REPORT_ADD_ENUM.FIRST_PAGE, REPORT_ADD_ENUM.NEW_PAGE, REPORT_ADD_ENUM.APPEND_PAGE

**Throws**
- OException

**AvsFunction:** TABLE_PrintTableToReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; int bunit = 0; String bunit_aux, filename, reporttitle, tabletitle, date_string = ""; output = Table.tableNew(); output.addCol( "deal_tracking_num", COL_TYPE_ENUM.COL_INT); output.addCol( "tran_num", COL_TYPE_ENUM.COL_INT); output.addCol( "ins_num", COL_TYPE_ENUM.COL_INT); output.addCol( "ins_type", COL_TYPE_ENUM.COL_INT); output.addCol( "trade_date", COL_TYPE_ENUM.COL_INT); output.addCol( "external_bunit", COL_TYPE_ENUM.COL_INT); output.addCol( "external_bunit_s", COL_TYPE_ENUM.COL_STRING); output.addCol( "mat_date", COL_TYPE_ENUM.COL_INT); output.addCol( "position", COL_TYPE_ENUM.COL_DOUBLE); output.addCol( "unit", COL_TYPE_ENUM.COL_INT); output.addCol( "currency", COL_TYPE_ENUM.COL_INT); output.addCol( "int_portfolio", COL_TYPE_ENUM.COL_INT); output.addCol( "trader_id", COL_TYPE_ENUM.COL_INT); output.addCol( "trader_id_s", COL_TYPE_ENUM.COL_STRING); // * set column formatting ** output.setRowHeaderWidth( 1); output.setColFormatAsRef( "ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); output.setColFormatAsRef( "currency",SHM_USR_TABLES_ENUM.CURRENCY_TABLE); output.setColFormatAsRef( "int_portfolio",SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); output.setColFormatAsDate( "trade_date", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH,DATE_LOCALE.DATE_LOCALE_US); output.setColFormatAsDate( "mat_date", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); output.setColFormatAsNotnlAcct( "position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output.setColFormatAsRef( "unit", SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE); output.formatSetWidth( "int_portfolio", 12); output.formatSetWidth( "unit", 12); output.formatSetWidth( "ins_type", 15); // * set output titles ** output.setColTitle( "deal_tracking_num", " Deal\nNumber"); output.setColTitle( "tran_num", " Tran\nNumber"); output.setColTitle( "ins_type", " Instr\ntype"); output.setColTitle( "external_bunit_s", " \nCounterparty"); output.setColTitle( "trade_date", " Trade\nDate"); output.setColTitle( "mat_date", " Maturity\nDate"); output.setColTitle( "position", " \nPosition"); output.setColTitle( "currency", " \nCurrency"); output.setColTitle( "int_portfolio", " \nPortfolio"); output.setColTitle( "trader_id_s", " \nTraded by"); output.setColTitle( "unit", " \nUnit"); // hide unused columns * output.colHide( "ins_num"); output.colHide( "trader_id"); output.colHide( "external_bunit"); output.colHide( "mat_date"); output.showTitleBreaks(); output.setTitleBreakPosition( ROW_POSITION_ENUM.ROW_BOTH); output.setTitleAboveChar( "-"); output.setTitleBelowChar( "-"); output.setColSeparator( " "); // sort the output table by deal tracking number output.clearGroupBy(); output.addGroupBy( "deal_tracking_num"); output.groupBy(); // set the report page size output.setPageMedia( "Letter"); // for either result bunit_aux = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); reporttitle = "Amended Validated Trades for " + bunit_aux; filename = bunit_aux + ".Amended_Trades.tlt"; // Assume you have populated some data into the // table output, now you want to OConsole.oprint report. if (output.getNumRows() != 0){ Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); } else { output.hideTitles(); //suppress titles for blank output Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string + "\n\nNo Amended Validated Trades to report"; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); output.showTitles(); //restore titles for next biz unit } // purge the tables createdfor this report output.destroy(); } }

### `viewPrintOk`

```java
public static void viewPrintOk() throws OException
```

Displays a dialog box presenting the option to view, print, or close reports. Creates and saves a txt file in the default outdir/reports directory.

**Throws**
- OException

**AvsFunction:** TABLE_ViewPrintOk

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where, filename; Table testtable; testtable = Table.tableNew(); what = "ab_tran.tran_num, ab_tran.external_bunit, ab_tran.proceeds," + "party.short_name"; from = "ab_tran, party"; where = "ab_tran.tran_status=3 and " + "party.party_id = ab_tran.external_bunit"; DBaseTable.loadFromDbWithSQL(testtable, what, from, where); filename = "Sample_Report.txt"; Report.reportStart(filename, "My Test"); Report.printTableToReport(testtable, REPORT_ADD_ENUM.FIRST_PAGE); Report.viewPrintOk(); Report.reportEnd(); testtable.viewTable(); testtable.destroy(); } }

### `reportPrint`

```java
public static void reportPrint() throws OException
```

Sends the current report to the printer.

**Throws**
- OException

**AvsFunction:** TABLE_ReportPrint

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; int ret_val, which_one; ret_val = 1 ; which_one = 1; output = Table.tableNew(); output.addCol("col1", COL_TYPE_ENUM.COL_INT); output.addCol("col2", COL_TYPE_ENUM.COL_STRING); output.addNumRows(5); output.setInt("col1", 1, 99); output.setInt("col1", 2, 88); output.setInt("col1", 3, 77); output.setInt("col1", 4, 99); output.setInt("col1", 5, 77); output.setString("col2", 1, "hello"); output.setString("col2", 2, "bye"); output.setString("col2", 3, "one"); output.setString("col2", 4, "two"); output.setString("col2", 5, "three"); output.viewTable(); Report.reportStart("c:\\temp\\rich.txt", "title"); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); switch (which_one){ case 1: Report.reportPrint(); break; case 2: ret_val = Report.reportPrintToPrinter("backoffice"); break; case 3: ret_val = Report.reportPrintToPrinter("backoffice2"); break; case 4: ret_val = Report.reportPrintToPrinter("frontoffice"); break; case 5: ret_val = Report.reportPrintToPrinter("frontoffice2"); break; default: Report.reportPrint(); break; } if (ret_val != 1){ OConsole.oprint("\nOpenJVS script New Printer Function, Report.reportPrintToPrinter() failed."); } Report.reportEnd(); output.destroy() ; } }

### `reportEnd`

```java
public static void reportEnd() throws OException
```

Closes and writes the report file to disk created by reportStart .

**Throws**
- OException

**AvsFunction:** TABLE_ReportEnd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Util.NULL_TABLE; String filename = "", reporttitle = "", bunit_aux = "", date_string = "", tabletitle; // Assume you have populated some data into the // table output, now you want to OConsole.oprint report. if (output.getNumRows() != 0){ Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string; output.setTableTitle( tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); } else { output.hideTitles(); //suppress titles for blank output Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string + "\n\nNo Amended Validated Trades to report"; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); output.showTitles(); //restore titles for next biz unit } // purge the tables createdfor this report output.destroy(); } }

### `reportPrintToPrinter`

```java
public static int reportPrintToPrinter(java.lang.String printername) throws OException
```

reportPrintToPrinter prints a report just as reportPrint () does, except instead of using the default printer as reportPrint ()does, you specify the name of the printer you wish the report to be sent to. It returns FALSE if an invalid printer is selected. The names of valid printers are found in View | Printer Settings in the Report Viewer, as well as in the Printer Setup application. This function does not manipulate its single argument. If the function fails the user should first check the spelling of the name of the printer. If the spelling is correct the user should then open the application Printer Setup and add the printer to the list of valid printers for that user.

**Parameters**
- printername - This must be the name of a valid printer for the user. The names of valid printers are found in View | Printer Settings in the Report Viewer, as well as in the Printer Setup application.

**Returns:** If the function succeeds it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED, if it fails it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** TABLE_ReportPrintToPrinter

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; int ret_val, which_one; ret_val = 1 ; which_one = 1; output = Table.tableNew(); output.addCol("col1", COL_TYPE_ENUM.COL_INT); output.addCol("col2", COL_TYPE_ENUM.COL_STRING); output.addNumRows(5); output.setInt("col1", 1, 99); output.setInt("col1", 2, 88); output.setInt("col1", 3, 77); output.setInt("col1", 4, 99); output.setInt("col1", 5, 77); output.setString("col2", 1, "hello"); output.setString("col2", 2, "bye"); output.setString("col2", 3, "one"); output.setString("col2", 4, "two"); output.setString("col2", 5, "three"); output.viewTable(); Report.reportStart("c:\\temp\\rich.txt", "title"); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); switch (which_one){ case 1: Report.reportPrint(); break; case 2: ret_val = Report.reportPrintToPrinter("backoffice"); break; case 3: ret_val = Report.reportPrintToPrinter("backoffice2"); break; case 4: ret_val = Report.reportPrintToPrinter("frontoffice"); break; case 5: ret_val = Report.reportPrintToPrinter("frontoffice2"); break; default: Report.reportPrint(); break; } if (ret_val != 1){ OConsole.oprint("\nOpenJVS script New Printer Function, Report.reportPrintToPrinter() failed."); } Report.reportEnd(); output.destroy() ; } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Util.NULL_TABLE; String filename = "", reporttitle = "", bunit_aux = "", date_string = "", tabletitle; // Assume you have populated some data into the // table output, now you want to OConsole.oprint report. if(output.getNumRows() != 0){ Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string; output.setTableTitle( tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); } else { output.hideTitles(); //suppress titles for blank output Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string + "\n\nNo Amended Validated Trades to report"; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); output.showTitles(); //restore titles for next biz unit } // purge the tables createdfor this report output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; int bunit = 0; String bunit_aux, filename, reporttitle, tabletitle, date_string = ""; output = Table.tableNew(); output.addCol( "deal_tracking_num", COL_TYPE_ENUM.COL_INT); output.addCol( "tran_num", COL_TYPE_ENUM.COL_INT); output.addCol( "ins_num", COL_TYPE_ENUM.COL_INT); output.addCol( "ins_type", COL_TYPE_ENUM.COL_INT); output.addCol( "trade_date", COL_TYPE_ENUM.COL_INT); output.addCol( "external_bunit", COL_TYPE_ENUM.COL_INT); output.addCol( "external_bunit_s", COL_TYPE_ENUM.COL_STRING); output.addCol( "mat_date", COL_TYPE_ENUM.COL_INT); output.addCol( "position", COL_TYPE_ENUM.COL_DOUBLE); output.addCol( "unit", COL_TYPE_ENUM.COL_INT); output.addCol( "currency", COL_TYPE_ENUM.COL_INT); output.addCol( "int_portfolio", COL_TYPE_ENUM.COL_INT); output.addCol( "trader_id", COL_TYPE_ENUM.COL_INT); output.addCol( "trader_id_s", COL_TYPE_ENUM.COL_STRING); // * set column formatting ** output.setRowHeaderWidth( 1); output.setColFormatAsRef( "ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); output.setColFormatAsRef( "currency",SHM_USR_TABLES_ENUM.CURRENCY_TABLE); output.setColFormatAsRef( "int_portfolio",SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); output.setColFormatAsDate( "trade_date", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH,DATE_LOCALE.DATE_LOCALE_US); output.setColFormatAsDate( "mat_date", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); output.setColFormatAsNotnlAcct( "position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output.setColFormatAsRef( "unit", SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE); output.formatSetWidth( "int_portfolio", 12); output.formatSetWidth( "unit", 12); output.formatSetWidth( "ins_type", 15); // * set output titles ** output.setColTitle( "deal_tracking_num", " Deal\nNumber"); output.setColTitle( "tran_num", " Tran\nNumber"); output.setColTitle( "ins_type", " Instr\ntype"); output.setColTitle( "external_bunit_s", " \nCounterparty"); output.setColTitle( "trade_date", " Trade\nDate"); output.setColTitle( "mat_date", " Maturity\nDate"); output.setColTitle( "position", " \nPosition"); output.setColTitle( "currency", " \nCurrency"); output.setColTitle( "int_portfolio", " \nPortfolio"); output.setColTitle( "trader_id_s", " \nTraded by"); output.setColTitle( "unit", " \nUnit"); // hide unused columns * output.colHide( "ins_num"); output.colHide( "trader_id"); output.colHide( "external_bunit"); output.colHide( "mat_date"); output.showTitleBreaks(); output.setTitleBreakPosition( ROW_POSITION_ENUM.ROW_BOTH); output.setTitleAboveChar( "-"); output.setTitleBelowChar( "-"); output.setColSeparator( " "); // sort the output table by deal tracking number output.clearGroupBy(); output.addGroupBy( "deal_tracking_num"); output.groupBy(); // set the report page size output.setPageMedia( "Letter"); // for either result bunit_aux = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); reporttitle = "Amended Validated Trades for " + bunit_aux; filename = bunit_aux + ".Amended_Trades.tlt"; // Assume you have populated some data into the // table output, now you want to OConsole.oprint report. if (output.getNumRows() != 0){ Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); } else { output.hideTitles(); //suppress titles for blank output Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string + "\n\nNo Amended Validated Trades to report"; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); output.showTitles(); //restore titles for next biz unit } // purge the tables createdfor this report output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where, filename; Table testtable; testtable = Table.tableNew(); what = "ab_tran.tran_num, ab_tran.external_bunit, ab_tran.proceeds," + "party.short_name"; from = "ab_tran, party"; where = "ab_tran.tran_status=3 and " + "party.party_id = ab_tran.external_bunit"; DBaseTable.loadFromDbWithSQL(testtable, what, from, where); filename = "Sample_Report.txt"; Report.reportStart(filename, "My Test"); Report.printTableToReport(testtable, REPORT_ADD_ENUM.FIRST_PAGE); Report.viewPrintOk(); Report.reportEnd(); testtable.viewTable(); testtable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; int ret_val, which_one; ret_val = 1 ; which_one = 1; output = Table.tableNew(); output.addCol("col1", COL_TYPE_ENUM.COL_INT); output.addCol("col2", COL_TYPE_ENUM.COL_STRING); output.addNumRows(5); output.setInt("col1", 1, 99); output.setInt("col1", 2, 88); output.setInt("col1", 3, 77); output.setInt("col1", 4, 99); output.setInt("col1", 5, 77); output.setString("col2", 1, "hello"); output.setString("col2", 2, "bye"); output.setString("col2", 3, "one"); output.setString("col2", 4, "two"); output.setString("col2", 5, "three"); output.viewTable(); Report.reportStart("c:\\temp\\rich.txt", "title"); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); switch (which_one){ case 1: Report.reportPrint(); break; case 2: ret_val = Report.reportPrintToPrinter("backoffice"); break; case 3: ret_val = Report.reportPrintToPrinter("backoffice2"); break; case 4: ret_val = Report.reportPrintToPrinter("frontoffice"); break; case 5: ret_val = Report.reportPrintToPrinter("frontoffice2"); break; default: Report.reportPrint(); break; } if (ret_val != 1){ OConsole.oprint("\nOpenJVS script New Printer Function, Report.reportPrintToPrinter() failed."); } Report.reportEnd(); output.destroy() ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Util.NULL_TABLE; String filename = "", reporttitle = "", bunit_aux = "", date_string = "", tabletitle; // Assume you have populated some data into the // table output, now you want to OConsole.oprint report. if (output.getNumRows() != 0){ Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string; output.setTableTitle( tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); } else { output.hideTitles(); //suppress titles for blank output Report.reportStart(filename, reporttitle); tabletitle = "Amended Trades Report\n" + "For: " + bunit_aux + "\nScript Tracking Number: 10008" + "\nDate: " + date_string + "\n\nNo Amended Validated Trades to report"; output.setTableTitle(tabletitle); Report.printTableToReport(output, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); output.showTitles(); //restore titles for next biz unit } // purge the tables createdfor this report output.destroy(); } }
```

## Provenance

Embedded pages: `Report.html`, `Report_1.html`
