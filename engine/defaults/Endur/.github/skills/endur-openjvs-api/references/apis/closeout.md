# Closeout

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Closeout extends java.lang.Object`

This class provides functionality for handling closeout.

## Constructors

### `Closeout`

```java
public Closeout()
```

No description documented.

## Methods

### `tableCloseoutTransFIFOByPfolioIns`

```java
public static int tableCloseoutTransFIFOByPfolioIns(int pfolio, int ins_num) throws OException
```

Runs the match off process for deals in the given portfolio having the given instrument number using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The portfolio id
- ins_num - The instrument Number

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByPfolioIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SHM_USR_TABLES_ENUM PORTFOLIO_TABLE = null; String strBunit = null; int ins_num=12345; int pfolio=Ref.getValue(PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num try { Closeout.tableCloseoutTransFIFOByPfolioIns(pfolio, ins_num); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades\n"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully\n"); } }

### `tableCloseoutTransLIFOByPfolioIns`

```java
public static int tableCloseoutTransLIFOByPfolioIns(int pfolio, int ins_num) throws OException
```

Runs the match off process for a given instrument number/portfolio combination using the Last In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - Portfolio id
- ins_num - Instrument Number

**Returns:** One (1) on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByPfolioIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num=12345; SHM_USR_TABLES_ENUM PORTFOLIO_TABLE = null; String strBunit = null; int pfolio=Ref.getValue(PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num try { Closeout.tableCloseoutTransLIFOByPfolioIns(pfolio, ins_num); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades\n"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully\n"); } }

### `tableCloseoutTransFIFOByQid`

```java
public static int tableCloseoutTransFIFOByQid(int qid) throws OException
```

Runs the FIFO match off for the current query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - the query id

**Returns:** One (1) for success NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 1; int LIFO = 0; String afs_filename = "FIFO_Closeout"; int qid = 0; int retval = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1,1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // ***** Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); retval = Closeout.tableCloseoutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method\n"); retval = Closeout.tableCloseoutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } if (retval != 1) { OConsole.oprint("\nFailed to Close Out\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }

### `tableCloseoutTransLIFOByQid`

```java
public static int tableCloseoutTransLIFOByQid(int qid) throws OException
```

Runs the LIFO match off for the current query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - the query id

**Returns:** One (1) for success NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 1; int LIFO = 0; String afs_filename = "FIFO_Closeout"; int qid = 0; int retval = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.getInt(1,1); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); retval = Closeout.tableCloseoutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method\n"); retval = Closeout.tableCloseoutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } if (retval != 1) { OConsole.oprint("\nFailed to Close Out\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }

### `tableCloseoutTransLIFOByPfolios`

```java
public static int tableCloseoutTransLIFOByPfolios( Table pfolio_list) throws OException
```

Runs the match off process for a given list of portfolios pfolio_list using the Last In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio_list - A Table containing a list of portfolio id's.

**Returns:** One (1) on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Jim's Bonds"; Table tblPfolios=Table.tableNew(); SHM_USR_TABLES_ENUM PORTFOLIO_TABLE = null; int pfolio=0; int retval=0; tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); pfolio=Ref.getValue(PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval=Closeout.tableCloseoutTransLIFOByPfolios(tblPfolios); if(retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully\n"); } else { OConsole.oprint("\nUnable to closeout trades\n"); } } }

### `tableCloseoutTransFIFOByPfolios`

```java
public static int tableCloseoutTransFIFOByPfolios( Table pfolio_list) throws OException
```

Runs the match off process for a given list of portfolios pfolio_list using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio_list - A one-column table containing a list of portfolio id's.

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Jim's Bonds"; Table tblPfolios = Table.tableNew(); int pfolio=0; int retval=0; tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); pfolio=Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval=Closeout.tableCloseoutTransFIFOByPfolios(tblPfolios); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseoutAllTransFIFO`

```java
public static int tableCloseoutAllTransFIFO(int bunit) throws OException
```

Runs the match off process for a given the given internal business unit bunit using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - Internal Business Unit id..

**Returns:** One (1) on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutAllTransFIFO

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SHM_USR_TABLES_ENUM PARTY_TABLE = null; String strBunit="Chase Co."; int bunit=Ref.getValue(PARTY_TABLE, strBunit); int retval=0; //Closeout all trades with for this business unit (FIFO) retval = Closeout.tableCloseoutAllTransFIFO(bunit); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully\n"); } else { OConsole.oprint("\nUnable to closeout trades\n"); } } }

### `tableCloseoutAllTransLIFO`

```java
public static int tableCloseoutAllTransLIFO(int bunit) throws OException
```

Runs the match off process for a given the given internal business unit bunit using the Last In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - Internal Business Unit id..

**Returns:** One (1) on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutAllTransLIFO

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SHM_USR_TABLES_ENUM PARTY_TABLE = null; String strBunit="Chase Co."; int bunit=Ref.getValue(PARTY_TABLE, strBunit); int retval=0; //Closeout all trades with for this business unit (LIFO) retval = Closeout.tableCloseoutAllTransLIFO(bunit); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully\n"); } else { OConsole.oprint("\nUnable to closeout trades\n"); } } }

### `tableCloseoutTransFIFOByQidDateRange`

```java
public static int tableCloseoutTransFIFOByQidDateRange(int qid, int start_date, int end_date) throws OException
```

Runs the FIFO match off for the current query for all days concerned.

**Parameters**
- qid - the query id
- start_date - a Julian date
- end_date - a Julian date

**Returns:** One (1) for success NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByQidDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 1; int LIFO = 0; String afs_filename = "FIFO_Closeout"; int start = OCalendar.getSOM(OCalendar.today()); int end = OCalendar.getEOM(OCalendar.today()); int qid = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1,1,OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); try { Closeout.tableCloseoutTransFIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } else { OConsole.oprint("\nUsing LIFO method\n"); try { Closeout.tableCloseoutTransLIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }

### `tableCloseoutTransLIFOByQidDateRange`

```java
public static int tableCloseoutTransLIFOByQidDateRange(int qid, int start_date, int end_date) throws OException
```

Runs the LIFO match off for the current query for all days concerned. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - the query id
- start_date - a Julian date
- end_date - a Julian date

**Returns:** One (1) for success NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByQidDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 0; int LIFO = 1; String afs_filename = "FIFO_Closeout"; int start = OCalendar.getSOM(OCalendar.today()); int end = OCalendar.getEOM(OCalendar.today()); int qid = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1,1,OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); try { Closeout.tableCloseoutTransFIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } else { OConsole.oprint("\nUsing LIFO method\n"); try { Closeout.tableCloseoutTransLIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }

### `tableUnwindCloseoutByDateId`

```java
public static int tableUnwindCloseoutByDateId(int date, int id) throws OException
```

Unwinds the close out process for closeout id for the date. The value for id can be found in the database table tran_match. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - the Julian date to unwind.
- id - the id for the portfolio combination.

**Returns:** One (1)on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_UnwindCloseOutByDateId

**Example:** package com.customer.glossary; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Bob's Trades", strQuery, dateStr; int pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); int date= OCalendar.today(); int ins_num = 12345; int process_id, retval; Table tran_match = Table.tableNew(); dateStr = OCalendar.formatJdForDbAccess(date); strQuery = " Select process_id from tran_match " + " where status = 1 "+ " and ins_num = " + Integer.toString(ins_num) + " and pfolio = " + Integer.toString(pfolio) + " and run_time = '" + dateStr + "'"; DBaseTable.execISql(tran_match, strQuery); process_id = tran_match.getInt(1,1); retval = Closeout.tableUnwindCloseoutByDateId(date, process_id); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nSuccessful unwinding trades"); } else { OConsole.oprint("\nNot able to unwind trades"); } } }

### `tableUnwindCloseoutByDate`

```java
public static int tableUnwindCloseoutByDate(int date) throws OException
```

Unwinds the close out process for the date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - the Julian date to unwind.

**Returns:** One (1) on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_UnwindCloseOutByDate

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); retVal = Closeout.tableUnwindCloseoutByDate(today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }

### `tableUnwindCloseoutByDateRange`

```java
public static int tableUnwindCloseoutByDateRange(int start_date, int end_date) throws OException
```

Unwinds the close out process for the date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_date - a Julian date
- end_date - a Julian date

**Returns:** One (1) on success or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_UnwindCloseOutByDateRange

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); int lastMonth = OCalendar.getSOM(OCalendar.getSOM(today)-1); retVal = Closeout.tableUnwindCloseoutByDateRange(lastMonth, today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }

### `tableCloseoutTrade`

```java
public static int tableCloseoutTrade( Table table, java.lang.String tran_col) throws OException
```

Closes out (changes the tran status to Closeout) the transactions listed in the given table. out transactions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table that contains the list of transactions to be closed out. The table must have a column named tran_num of type COL_TYPE_ENUM.COL_INT that contains ttran_num.
- tran_col - The name of the column containing the tran_nums.

**Returns:** One (1) on success or zero (0) on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTradeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Table.tableNew(); tran_num_table = tran_num_table.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade try { Closeout.tableCloseoutTrade(tran_num_table, 1); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully"); } }

### `tableCloseoutTrade`

```java
public static int tableCloseoutTrade( Table table, java.lang.String tran_col, java.lang.String version_col) throws OException
```

Closes out (changes the tran status to Closeout) the transactions listed in the given table. out transactions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table that contains the list of transactions to be closed out. The table must have a column named tran_num of type COL_TYPE_ENUM.COL_INT that contains ttran_num.
- tran_col - The name of the column containing the tran_nums.
- version_col - The name of the column containing the version number of the transaction to be closed out. Set to zero (0) to use the default version.

**Returns:** One (1) on success or zero (0) on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTradeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Table.tableNew(); tran_num_table = tran_num_table.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade try { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully"); } }

### `tableCloseoutTrade`

```java
public static int tableCloseoutTrade( Table table, int tran_col) throws OException
```

Closes out (changes the tran status to Closeout) the transactions listed in the given table. out transactions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table that contains the list of transactions to be closed out. The table must have a column named tran_num of type COL_TYPE_ENUM.COL_INT that contains ttran_num.
- tran_col - The number of the column containing the tran_nums.

**Returns:** One (1) on success, or zero (0) on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Table.tableNew(); tran_num_table = tran_num_table.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade try { Closeout.tableCloseoutTrade(tran_num_table, 1); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully"); } }

### `tableCloseoutTrade`

```java
public static int tableCloseoutTrade( Table table, int tran_col, int version_col) throws OException
```

Closes out (changes the tran status to Closeout) the transactions listed in the given table. out transactions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table that contains the list of transactions to be closed out. The table must have a column named tran_num of type COL_TYPE_ENUM.COL_INT that contains ttran_num.
- tran_col - The number of the column containing the tran_nums.
- version_col - The number of the column containing the version number of the transaction to be closed out. Set to zero (0) to use the default version.

**Returns:** One (1) on success, or zero (0) on error.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Table.tableNew(); tran_num_table = tran_num_table.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade try { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully"); } }

### `fifoAvgPriceByPfolioIns`

```java
public static int fifoAvgPriceByPfolioIns(int pfolio, int ins_num, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by portfolio with average prices using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The portfolio id.
- ins_num - The instrument number.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByPfolioIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio= 20020; int ins_num = 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) try { Closeout.fifoAvgPriceByPfolioIns(pfolio, ins_num, use_prior_avg_price, report); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); Util.exitSucceed(); } }

### `fifoAvgPriceByPfolios`

```java
public static int fifoAvgPriceByPfolios( Table pfolio_list, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by portfolio list with average prices using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio_list - A pointer to a table containing a list of portfolio ids.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio= 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); Table pfolio_list = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) pfolio_list.addCol( "pfolio", COL_TYPE_ENUM.COL_INT); pfolio_list.addRowsWithValues( "20020"); // Add more pfolios on the table // ... try { Closeout.fifoAvgPriceByPfolios(pfolio_list, use_prior_avg_price, report); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); Util.exitSucceed(); } }

### `lifoAvgPriceByPfolios`

```java
public static int lifoAvgPriceByPfolios( Table pfolio_list, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by portfolio list with average prices using the Last In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio_list - A pointer to a table containing a list of portfolio ids.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_LifoAvgPriceByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio; int use_prior_avg_price; Table pfolio_tbl; Table report; pfolio_tbl = Table.tableNew("Portfolio IDs"); pfolio_tbl.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_tbl.addNumRows( 2); pfolio = 20020; pfolio_tbl.setInt( "pfolio", 1, pfolio); pfolio = 20021; pfolio_tbl.setInt( "pfolio", 2, pfolio); use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) try { Closeout.lifoAvgPriceByPfolios(pfolio_tbl, use_prior_avg_price, report); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); Util.exitSucceed(); } }

### `fifoAvgPriceByBunit`

```java
public static int fifoAvgPriceByBunit(int bunit, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by business unit with average prices using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The business unit id.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByBunit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit = 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.fifoAvgPriceByBunit(bunit, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }

### `fifoAvgPriceByQid`

```java
public static int fifoAvgPriceByQid(int qid, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by query id with average prices using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query id number.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.fifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }

### `lifoAvgPriceByQid`

```java
public static int lifoAvgPriceByQid(int qid, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by query id with average prices using the Last In First Out Method. . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query id number.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_LifoAvgPriceByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.lifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }

### `fifoAvgPriceByQidDateRange`

```java
public static int fifoAvgPriceByQidDateRange(int qid, int start_date, int end_date, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by query id for the given date range with average prices using the First In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query id number.
- start_date - The Julian date of the start of the date range.
- end_date - The Julian date of the end of the date range.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByQidDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int start_date = 36330; int end_date = 36360; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.fifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }

### `lifoAvgPriceByQidDateRange`

```java
public static int lifoAvgPriceByQidDateRange(int qid, int start_date, int end_date, int use_prior_avg_price, Table report) throws OException
```

Runs the match off process by query id for the given date range with average prices using the Last In First Out Method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query id number.
- start_date - The Julian date of the start of the date range.
- end_date - The Julian date of the end of the date range.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_LifoAvgPriceByQidDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int start_date = 36330; int end_date = 36360; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.lifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }

### `byDefinition`

```java
public static int byDefinition(java.lang.String szDefName) throws OException
```

This function allows users to run closeout definitions from scripts. It is assumed that the qid is generated from a transaction query. Prerequisites: The definition must exist. Security: The user must have security privilege to run scripts. GUI: This function is the equivalence of clicking the "Process" button after selecting a closeout definition from the Closeout Processing module from the Operations Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- szDefName - The name of the saved closeout definition to run.

**Returns:** On success, this function returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure, it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE or error codes from database failure.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_ByDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Closeout.byDefinition("MY Closeout"); } catch (OException exception) { OConsole.oprint("Failed\n"); Util.exitFail(); } OConsole.oprint("Success\n"); } }

### `byDefinition`

```java
public static int byDefinition(java.lang.String szDefName, int iQryID) throws OException
```

This function allows users to run closeout definitions from scripts. It is assumed that the qid is generated from a transaction query. Prerequisites: The definition must exist. Security: The user must have security privilege to run scripts. GUI: This function is the equivalence of clicking the "Process" button after selecting a closeout definition from the Closeout Processing module from the Operations Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- szDefName - The name of the saved closeout definition to run.
- iQryID - This is the optional query id containing all the transactions you want to close out. If this argument is 0 or unspecified, the query on the closeout definition will be used.

**Returns:** On success, this function returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure, it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE or error codes from database failure.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_ByDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Closeout.byDefinition("MY Closeout", 0); } catch (OException exception) { OConsole.oprint("Failed\n"); Util.exitFail(); } OConsole.oprint("Success\n"); } }

### `insertMatch`

```java
public static int insertMatch(int deal_num, int deal_num2, double new_pos, double new_pos2, double match_pos, double avg_price) throws OException
```

This function is part of the custom closeout process, it marks two deals a match in a custom closeout script. A custom closeout script takes a table containing deals from the 'DealsTable' column of argt. It is up to the user or scripter to decide how the deals should be processed. Once the user have decided two deals should be matched off for a closeout, he/she would then call Closeout.insertMatch . Upon the completion of the script, all match inserted would be written to database. To create a custom closeout definition, the user can follow the procedure of creating a normal closeout definition, but change the closeout method to 'Custom' and select a custom closeout script to do the matching. A custom closeout definition can be run from the closeout module in operations manager or by calling byDefinition () from a script. This function should ONLY be called from a script specifically written for a closeout definition. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_num - deal_tracking_num of the first deal - The realized PNL is assigned to this deal.
- deal_num2 - deal_tracking_num of the second deal
- new_pos - new position of the first deal after this match
- new_pos2 - new position of the second deal after this match
- match_pos - matched position for this closeout
- avg_price - price of the instrument for this closeout

**Returns:** On success, it returns the number of matches you have done so far. On failure, it returns -1.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_InsertMatch

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_CLOSEOUT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class exampleCloseoutProcessing implements IScript { @Override public void execute(IContainerContext context) throws OException { int sellDealNum, buyDealNum; Double remPosition, buyPosition, matchPrice; Double remBuyPosition, remSellPosition; int x, numRows; Table argt, dealsTable; argt = context.getArgumentsTable(); if ((Table.isTableValid(argt) == 0) || (argt.getNumRows() <= 0)) return; // This is not being run as part of the Close Out Processing dealsTable = argt.getTable("DealsTable", 1); if (Table.isTableValid(dealsTable) == 0) throw new OException("Invalid arguments table. Confirm this is configured in the Closeout Processing Window."); // nothing to do numRows = dealsTable.getNumRows(); if (numRows <= 0) return; // initialize variables so that this compiles. sellDealNum = buyDealNum = 0; remPosition = buyPosition = matchPrice = 0.0; remBuyPosition = remSellPosition = 0.0 // move through the table of deals for(x=1;x<=numRows;x++) { // Insert logic to determine which buys match which sells Closeout.insertMatch(sellDealNum, buyDealNum, remSellPosition, RemBuyPosition, buyPosition * -1.0, matchPrice); } return; } }

### `insertMatch`

```java
public static int insertMatch(int deal_num, int deal_num2, double new_pos, double new_pos2, double match_pos, double avg_price, double recover_pos) throws OException
```

This function is part of the custom closeout process, it marks two deals a match in a custom closeout script. A custom closeout script takes a table containing deals from the 'DealsTable' column of argt. It is up to the user or scripter to decide how the deals should be processed. Once the user have decided two deals should be matched off for a closeout, he/she would then call Closeout.insertMatch . Upon the completion of the script, all match inserted would be written to database. To create a custom closeout definition, the user can follow the procedure of creating a normal closeout definition, but change the closeout method to 'Custom' and select a custom closeout script to do the matching. A custom closeout definition can be run from the closeout module in operations manager or by calling byDefinition () from a script. This function should ONLY be called from a script specifically written for a closeout definition. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_num - deal_tracking_num of the first deal - The realized PNL is assigned to this deal.
- deal_num2 - deal_tracking_num of the second deal
- new_pos - new position of the first deal after this match
- new_pos2 - new position of the second deal after this match
- match_pos - matched position for this closeout
- avg_price - price of the instrument for this closeout
- recover_pos - 0.0 : this is the saved average position that we can use to calculate the next average price in the next closeout. It is defaulted to 0.

**Returns:** On success, it returns the number of matches you have done so far. On failure, it returns -1.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_InsertMatch

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_CLOSEOUT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class exampleCloseoutProcessing implements IScript { @Override public void execute(IContainerContext context) throws OException { int sellDealNum, buyDealNum; Double remPosition, buyPosition, matchPrice, avgPosition; Double remBuyPosition, remSellPosition; int x, numRows; Table argt, dealsTable; argt = context.getArgumentsTable(); if ((Table.isTableValid(argt) == 0) || (argt.getNumRows() <= 0)) return; // This is not being run as part of the Close Out Processing dealsTable = argt.getTable("DealsTable", 1); if (Table.isTableValid(dealsTable) == 0) throw new OException("Invalid arguments table. Confirm this is configured in the Closeout Processing Window."); // nothing to do numRows = dealsTable.getNumRows(); if (numRows <= 0) return; // initialize variables so that this compiles. sellDealNum = buyDealNum = 0; remPosition = buyPosition = matchPrice = avgPosition = 0.0; remBuyPosition = remSellPosition = 0.0 // move through the table of deals for(x=1;x<=numRows;x++) { // Insert logic to determine which buys match which sells Closeout.insertMatch(sellDealNum, buyDealNum, remSellPosition, RemBuyPosition, buyPosition * -1.0, matchPrice, avgPosition); } return; } }

### `insertMatch`

```java
public static int insertMatch(int deal_num, int deal_num2, double new_pos, double new_pos2, double match_pos, double avg_price, double recover_pos, double recover_price) throws OException
```

This function is part of the custom closeout process, it marks two deals a match in a custom closeout script. A custom closeout script takes a table containing deals from the 'DealsTable' column of argt. It is up to the user or scripter to decide how the deals should be processed. Once the user have decided two deals should be matched off for a closeout, he/she would then call Closeout.insertMatch . Upon the completion of the script, all match inserted would be written to database. To create a custom closeout definition, the user can follow the procedure of creating a normal closeout definition, but change the closeout method to 'Custom' and select a custom closeout script to do the matching. A custom closeout definition can be run from the closeout module in operations manager or by calling byDefinition () from a script. This function should ONLY be called from a script specifically written for a closeout definition. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_num - deal_tracking_num of the first deal - The realized PNL is assigned to this deal.
- deal_num2 - deal_tracking_num of the second deal
- new_pos - new position of the first deal after this match
- new_pos2 - new position of the second deal after this match
- match_pos - matched position for this closeout
- avg_price - price of the instrument for this closeout
- recover_pos - 0.0 : this is the saved average position that we can use to calculate the next average price in the next closeout. It is defaulted to 0.
- recover_price - 0.0 : this is the saved average price that we can use to calculate the next average price in the next closeout. It is defaulted to 0.

**Returns:** On success, it returns the number of matches you have done so far. On failure, it returns -1.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_InsertMatch

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_CLOSEOUT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class exampleCloseoutProcessing implements IScript { @Override public void execute(IContainerContext context) throws OException { int sellDealNum, buyDealNum; Double remPosition, buyPosition, matchPrice, avgPrice, avgPosition; Double remBuyPosition, remSellPosition; int x, numRows; Table argt, dealsTable; argt = context.getArgumentsTable(); if ((Table.isTableValid(argt) == 0) || (argt.getNumRows() <= 0)) return; // This is not being run as part of the Close Out Processing dealsTable = argt.getTable("DealsTable", 1); if (Table.isTableValid(dealsTable) == 0) throw new OException("Invalid arguments table. Confirm this is configured in the Closeout Processing Window."); // nothing to do numRows = dealsTable.getNumRows(); if (numRows <= 0) return; // initialize variables so that this compiles. sellDealNum = buyDealNum = 0; remPosition = buyPosition = matchPrice = avgPrice = avgPosition = 0.0; remBuyPosition = remSellPosition = 0.0 // move through the table of deals for(x=1;x<=numRows;x++) { // Insert logic to determine which buys match which sells Closeout.insertMatch(sellDealNum, buyDealNum, remSellPosition, RemBuyPosition, buyPosition * -1.0, matchPrice, avgPosition, avgPrice); } return; } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SHM_USR_TABLES_ENUM PORTFOLIO_TABLE = null; String strBunit = null; int ins_num=12345; int pfolio=Ref.getValue(PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num try { Closeout.tableCloseoutTransFIFOByPfolioIns(pfolio, ins_num); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades\n"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num=12345; SHM_USR_TABLES_ENUM PORTFOLIO_TABLE = null; String strBunit = null; int pfolio=Ref.getValue(PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num try { Closeout.tableCloseoutTransLIFOByPfolioIns(pfolio, ins_num); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades\n"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 1; int LIFO = 0; String afs_filename = "FIFO_Closeout"; int qid = 0; int retval = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1,1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // ***** Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); retval = Closeout.tableCloseoutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method\n"); retval = Closeout.tableCloseoutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } if (retval != 1) { OConsole.oprint("\nFailed to Close Out\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 1; int LIFO = 0; String afs_filename = "FIFO_Closeout"; int qid = 0; int retval = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.getInt(1,1); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); retval = Closeout.tableCloseoutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method\n"); retval = Closeout.tableCloseoutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } if (retval != 1) { OConsole.oprint("\nFailed to Close Out\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Jim's Bonds"; Table tblPfolios=Table.tableNew(); SHM_USR_TABLES_ENUM PORTFOLIO_TABLE = null; int pfolio=0; int retval=0; tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); pfolio=Ref.getValue(PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval=Closeout.tableCloseoutTransLIFOByPfolios(tblPfolios); if(retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully\n"); } else { OConsole.oprint("\nUnable to closeout trades\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Jim's Bonds"; Table tblPfolios = Table.tableNew(); int pfolio=0; int retval=0; tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); pfolio=Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval=Closeout.tableCloseoutTransFIFOByPfolios(tblPfolios); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SHM_USR_TABLES_ENUM PARTY_TABLE = null; String strBunit="Chase Co."; int bunit=Ref.getValue(PARTY_TABLE, strBunit); int retval=0; //Closeout all trades with for this business unit (FIFO) retval = Closeout.tableCloseoutAllTransFIFO(bunit); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully\n"); } else { OConsole.oprint("\nUnable to closeout trades\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SHM_USR_TABLES_ENUM PARTY_TABLE = null; String strBunit="Chase Co."; int bunit=Ref.getValue(PARTY_TABLE, strBunit); int retval=0; //Closeout all trades with for this business unit (LIFO) retval = Closeout.tableCloseoutAllTransLIFO(bunit); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nClosed out trades successfully\n"); } else { OConsole.oprint("\nUnable to closeout trades\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 1; int LIFO = 0; String afs_filename = "FIFO_Closeout"; int start = OCalendar.getSOM(OCalendar.today()); int end = OCalendar.getEOM(OCalendar.today()); int qid = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1,1,OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); try { Closeout.tableCloseoutTransFIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } else { OConsole.oprint("\nUsing LIFO method\n"); try { Closeout.tableCloseoutTransLIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //set the flag to TRUE to choose FIFO or LIFO methodology to closeout trades int FIFO = 0; int LIFO = 1; String afs_filename = "FIFO_Closeout"; int start = OCalendar.getSOM(OCalendar.today()); int end = OCalendar.getEOM(OCalendar.today()); int qid = 0; String err_str = ""; Table afs_table; Table argt = Table.tableNew(); String sFileName = "STD_Adhoc_FIFO"; String error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started\n"); qid = argt.getInt("QueryId", 1); if (qid <=0) { OConsole.oprint("\nInvalid QueryId....Unable to Proceed\n"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0) { OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed\n"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1,1,OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nCouldn't Save Lock File to DB\n"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1) { OConsole.oprint("\nUsing FIFO method\n"); try { Closeout.tableCloseoutTransFIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } else { OConsole.oprint("\nUsing LIFO method\n"); try { Closeout.tableCloseoutTransLIFOByQidDateRange(qid, start, end); } catch (OException exception) { OConsole.oprint("\nFailed to Close Out\n"); afs_table.destroy(); Util.exitFail(); } } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str + "\n"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended\n"); Util.exitSucceed(); } }
```

```java
package com.customer.glossary; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Bob's Trades", strQuery, dateStr; int pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); int date= OCalendar.today(); int ins_num = 12345; int process_id, retval; Table tran_match = Table.tableNew(); dateStr = OCalendar.formatJdForDbAccess(date); strQuery = " Select process_id from tran_match " + " where status = 1 "+ " and ins_num = " + Integer.toString(ins_num) + " and pfolio = " + Integer.toString(pfolio) + " and run_time = '" + dateStr + "'"; DBaseTable.execISql(tran_match, strQuery); process_id = tran_match.getInt(1,1); retval = Closeout.tableUnwindCloseoutByDateId(date, process_id); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nSuccessful unwinding trades"); } else { OConsole.oprint("\nNot able to unwind trades"); } } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); retVal = Closeout.tableUnwindCloseoutByDate(today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); int lastMonth = OCalendar.getSOM(OCalendar.getSOM(today)-1); retVal = Closeout.tableUnwindCloseoutByDateRange(lastMonth, today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Table.tableNew(); tran_num_table = tran_num_table.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade try { Closeout.tableCloseoutTrade(tran_num_table, 1); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Table.tableNew(); tran_num_table = tran_num_table.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade try { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } catch (OException exception) { OConsole.oprint("\nUnable to closeout trades"); Util.exitFail(); } OConsole.oprint("\nClosed out trades successfully"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio= 20020; int ins_num = 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) try { Closeout.fifoAvgPriceByPfolioIns(pfolio, ins_num, use_prior_avg_price, report); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio= 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); Table pfolio_list = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) pfolio_list.addCol( "pfolio", COL_TYPE_ENUM.COL_INT); pfolio_list.addRowsWithValues( "20020"); // Add more pfolios on the table // ... try { Closeout.fifoAvgPriceByPfolios(pfolio_list, use_prior_avg_price, report); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio; int use_prior_avg_price; Table pfolio_tbl; Table report; pfolio_tbl = Table.tableNew("Portfolio IDs"); pfolio_tbl.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_tbl.addNumRows( 2); pfolio = 20020; pfolio_tbl.setInt( "pfolio", 1, pfolio); pfolio = 20021; pfolio_tbl.setInt( "pfolio", 2, pfolio); use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) try { Closeout.lifoAvgPriceByPfolios(pfolio_tbl, use_prior_avg_price, report); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit = 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.fifoAvgPriceByBunit(bunit, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.fifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.lifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int start_date = 36330; int end_date = 36360; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.fifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid= 20020; int start_date = 36330; int end_date = 36360; int use_prior_avg_price = 1; Table report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if(Closeout.lifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Closeout.byDefinition("MY Closeout"); } catch (OException exception) { OConsole.oprint("Failed\n"); Util.exitFail(); } OConsole.oprint("Success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Closeout.byDefinition("MY Closeout", 0); } catch (OException exception) { OConsole.oprint("Failed\n"); Util.exitFail(); } OConsole.oprint("Success\n"); } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_CLOSEOUT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class exampleCloseoutProcessing implements IScript { @Override public void execute(IContainerContext context) throws OException { int sellDealNum, buyDealNum; Double remPosition, buyPosition, matchPrice; Double remBuyPosition, remSellPosition; int x, numRows; Table argt, dealsTable; argt = context.getArgumentsTable(); if ((Table.isTableValid(argt) == 0) || (argt.getNumRows() <= 0)) return; // This is not being run as part of the Close Out Processing dealsTable = argt.getTable("DealsTable", 1); if (Table.isTableValid(dealsTable) == 0) throw new OException("Invalid arguments table. Confirm this is configured in the Closeout Processing Window."); // nothing to do numRows = dealsTable.getNumRows(); if (numRows <= 0) return; // initialize variables so that this compiles. sellDealNum = buyDealNum = 0; remPosition = buyPosition = matchPrice = 0.0; remBuyPosition = remSellPosition = 0.0 // move through the table of deals for(x=1;x<=numRows;x++) { // Insert logic to determine which buys match which sells Closeout.insertMatch(sellDealNum, buyDealNum, remSellPosition, RemBuyPosition, buyPosition * -1.0, matchPrice); } return; } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_CLOSEOUT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class exampleCloseoutProcessing implements IScript { @Override public void execute(IContainerContext context) throws OException { int sellDealNum, buyDealNum; Double remPosition, buyPosition, matchPrice, avgPosition; Double remBuyPosition, remSellPosition; int x, numRows; Table argt, dealsTable; argt = context.getArgumentsTable(); if ((Table.isTableValid(argt) == 0) || (argt.getNumRows() <= 0)) return; // This is not being run as part of the Close Out Processing dealsTable = argt.getTable("DealsTable", 1); if (Table.isTableValid(dealsTable) == 0) throw new OException("Invalid arguments table. Confirm this is configured in the Closeout Processing Window."); // nothing to do numRows = dealsTable.getNumRows(); if (numRows <= 0) return; // initialize variables so that this compiles. sellDealNum = buyDealNum = 0; remPosition = buyPosition = matchPrice = avgPosition = 0.0; remBuyPosition = remSellPosition = 0.0 // move through the table of deals for(x=1;x<=numRows;x++) { // Insert logic to determine which buys match which sells Closeout.insertMatch(sellDealNum, buyDealNum, remSellPosition, RemBuyPosition, buyPosition * -1.0, matchPrice, avgPosition); } return; } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_CLOSEOUT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class exampleCloseoutProcessing implements IScript { @Override public void execute(IContainerContext context) throws OException { int sellDealNum, buyDealNum; Double remPosition, buyPosition, matchPrice, avgPrice, avgPosition; Double remBuyPosition, remSellPosition; int x, numRows; Table argt, dealsTable; argt = context.getArgumentsTable(); if ((Table.isTableValid(argt) == 0) || (argt.getNumRows() <= 0)) return; // This is not being run as part of the Close Out Processing dealsTable = argt.getTable("DealsTable", 1); if (Table.isTableValid(dealsTable) == 0) throw new OException("Invalid arguments table. Confirm this is configured in the Closeout Processing Window."); // nothing to do numRows = dealsTable.getNumRows(); if (numRows <= 0) return; // initialize variables so that this compiles. sellDealNum = buyDealNum = 0; remPosition = buyPosition = matchPrice = avgPrice = avgPosition = 0.0; remBuyPosition = remSellPosition = 0.0 // move through the table of deals for(x=1;x<=numRows;x++) { // Insert logic to determine which buys match which sells Closeout.insertMatch(sellDealNum, buyDealNum, remSellPosition, RemBuyPosition, buyPosition * -1.0, matchPrice, avgPosition, avgPrice); } return; } }
```

## Provenance

Embedded pages: `Closeout.html`, `Closeout_1.html`
