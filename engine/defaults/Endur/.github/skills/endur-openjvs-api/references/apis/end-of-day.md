# EndOfDay

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class EndOfDay extends java.lang.Object`

This class provides functionality for end of day processing.

## Constructors

### `EndOfDay`

```java
public EndOfDay()
```

No description documented.

## Methods

### `resetDealsByQid`

```java
public static Table resetDealsByQid(int qid, int reset_date) throws OException
```

Resets deals in the specified query for the specified date. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - the query ID of a query containing transaction numbers.
- reset_date - The date to reset the deals.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByQid

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_ResetsDealsByQid //Script Type: Main //Description: Resets all of the indexes for a // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int x; int today; int qid; int errors_in_resets; String date_str; String log_file; String start_str; String end_str; String error_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); log_file = "Reset_Process.log"; Util.errorInitLog(log_file); start_str = "INFO: => Starting Reset Processing for " + date_str + ". <="; Util.errorWriteString(log_file, start_str); qid = argt.getInt( "QueryId",1); reset_info = EndOfDay.resetDealsByQid(qid, today); // Check the Reset Info Table for Failures errors_in_resets = 0; for (x = 1; x <= reset_info.getNumRows(); x++) { if (reset_info.getInt("success",x) == 0) errors_in_resets++; } if (errors_in_resets > 0) { error_str = "ERROR: => There were " + errors_in_resets + " errors in " + " the fixings process. See the Reset Report for details."; Util.errorWriteString(log_file, error_str); } else { error_str = "INFO: => Reset process completed with no errors. <="; Util.errorWriteString(log_file, error_str); } end_str = "INFO: => Finished Processing Resets. <="; Util.errorWriteString(log_file, end_str); // Clean Up and Check for Errors reset_info.destroy(); if (errors_in_resets > 0) { Util.exitFail(); } Util.exitSucceed(); } }

### `resetDealsByQid`

```java
public static Table resetDealsByQid(int qid, int reset_date, int fixing_service_id) throws OException
```

Resets deals in the specified query for the specified date. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - the query ID of a query containing transaction numbers.
- reset_date - The date to reset the deals.
- fixing_service_id - (Optional)The id of the fixing service to use for processing the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByQid

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_ResetsDealsByQid //Script Type: Main //Description: Resets all of the indexes for a // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int x; int today; int qid; int fixing_service_id = 0; int errors_in_resets; String date_str; String log_file; String start_str; String end_str; String error_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); log_file = "Reset_Process.log"; Util.errorInitLog(log_file); start_str = "INFO: => Starting Reset Processing for " + date_str + ". <="; Util.errorWriteString(log_file, start_str); qid = argt.getInt("QueryId",1); reset_info = EndOfDay.resetDealsByQid(qid, today, fixing_service_id); // Check the Reset Info Table for Failures errors_in_resets = 0; for (x = 1; x <= reset_info.getNumRows(); x++) { if (reset_info.getInt("success", x) == 0) { errors_in_resets++; } } if (errors_in_resets > 0) { error_str = "ERROR: => There were " + errors_in_resets + " errors in " + " the fixings process. See the Reset Report for details."; Util.errorWriteString(log_file, error_str); } else { error_str = "INFO: => Reset process completed with no errors. <="; Util.errorWriteString(log_file, error_str); } end_str = "INFO: => Finished Processing Resets. <="; Util.errorWriteString(log_file, end_str); // Clean Up and Check for Errors reset_info.destroy(); if (errors_in_resets > 0) { Util.exitFail(); } Util.exitSucceed(); } }

### `resetDealsByQidIndex`

```java
public static Table resetDealsByQidIndex(int qid, int inp_index_id, int reset_date) throws OException
```

Resets deals in the specified query for specified index and date. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query ID of a query containing transaction numbers.
- inp_index_id - The unique ID of the index to perform the fixings on.
- reset_date - The date to reset the deals.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByQidIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Type: Main //Description: Resets deals in the specified query for specified index and date. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int today; int qid; String date_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); qid = argt .getInt("QueryId", 1); reset_info = EndOfDay.resetDealsByQidIndex(qid, 1020004, today); reset_info.viewTable(); } }

### `resetDealsByQidIndex`

```java
public static Table resetDealsByQidIndex(int qid, int inp_index_id, int reset_date, int fixing_service_id) throws OException
```

Resets deals in the specified query for specified index and date. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query ID of a query containing transaction numbers.
- inp_index_id - The unique ID of the index to perform the fixings on.
- reset_date - The date to reset the deals.
- fixing_service_id - (Optional)The id of the fixing service to use for processing the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByQidIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Type: Main //Description: Resets deals in the specified query for specified index and date. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int today; int qid; int fixing_service_id = 0; String date_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); qid = argt .getInt("QueryId", 1); reset_info = EndOfDay.resetDealsByQidIndex(qid, 1020004, today, fixing_service_id); reset_info.viewTable(); } }

### `resetDealsByTranList`

```java
public static Table resetDealsByTranList( Table tran_num_list, int reset_date) throws OException
```

Resets the list of deals for the specified date. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. If the Reset Conv is daily or daily all and the projection methods Rate Reset Method is set to Daily Average, then the deal is using what's called short stripping or what you refer to as virtual daily resets. This means that there is only one real reset per month, which is comprised of a rolled up daily average of historical prices. This saves on having a reset in the database for every day of the deal (which is the case if the Rate Reset Method is set to Normal). Instead, there is only one reset per month. When using resetDealsByTranList () on such a deal and the only resets that are fixed are these "virtual" ones, then the deal is not really changed and the return table will not be generated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num_list - A table containing a column of transaction numbers.
- reset_date - The date to reset the deals.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByTranList

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where, date_str; int today, fixing_service_id = 0; Table tran_list, reset_info; tran_list = Table.tableNew(); what = "ab_tran.tran_num"; from = "ab_tran"; where = "ab_tran.tran_num < 20010"; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); tran_list.destroy(); Util.exitFail(); } reset_info = EndOfDay.resetDealsByTranList(tran_list, today); reset_info.viewTable(); } }

### `resetDealsByTranList`

```java
public static Table resetDealsByTranList( Table tran_num_list, int reset_date, int fixing_service_id) throws OException
```

Resets the list of deals for the specified date. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. If the Reset Conv is daily or daily all and the projection methods Rate Reset Method is set to Daily Average, then the deal is using what's called short stripping or what you refer to as virtual daily resets. This means that there is only one real reset per month, which is comprised of a rolled up daily average of historical prices. This saves on having a reset in the database for every day of the deal (which is the case if the Rate Reset Method is set to Normal). Instead, there is only one reset per month. When using resetDealsByTranList () on such a deal and the only resets that are fixed are these "virtual" ones, then the deal is not really changed and the return table will not be generated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num_list - A table containing a column of transaction numbers.
- reset_date - The date to reset the deals.
- fixing_service_id - (Optional)The id of the fixing service to use for processing the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByTranList

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where, date_str; int today, fixing_service_id = 0; Table tran_list, reset_info; tran_list = Table.tableNew(); what = "ab_tran.tran_num"; from = "ab_tran"; where = "ab_tran.tran_num < 20010"; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); tran_list.destroy(); Util.exitFail(); } reset_info = EndOfDay.resetDealsByTranList(tran_list, today, fixing_service_id); reset_info.viewTable(); } }

### `resetDealsByTranListIndex`

```java
public static Table resetDealsByTranListIndex( Table tran_num_list, int index_id, int reset_date) throws OException
```

Reset the list of deals for the index and date specified. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num_list - A table containing a column of transaction numbers to reset
- index_id - The unique id of the index to perform the fixings on.
- reset_date - The date to reset the deals.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByTranListIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, index, reset_date; Table tran_list = Table.tableNew("tran_list"); Table fixResults = Table.tableNew("fixes"); //Create list of transactions tran_list.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tran_list.addRow(); tran_list.setInt(1, 1, 28502); //Option deal //Perform Reset index = 1020001; reset_date = 39200; //Reset Date from Reset tab in Deal Entry Screen fixResults = EndOfDay.resetDealsByTranListIndex(tran_list, index, reset_date); if (Table.isTableValid(fixResults) == 1) { OConsole.oprint("\nSuccessfully Reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); fixResults.viewTable(); } else { OConsole.oprint("\nUnsuccessful in attempt to reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); } } }

### `resetDealsByTranListIndex`

```java
public static Table resetDealsByTranListIndex( Table tran_num_list, int index_id, int reset_date, int fixing_service_id) throws OException
```

Reset the list of deals for the index and date specified. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num_list - A table containing a column of transaction numbers to reset
- index_id - The unique id of the index to perform the fixings on.
- reset_date - The date to reset the deals.
- fixing_service_id - (Optional)The id of the fixing service to use for processing the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByTranListIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, index, reset_date; Table tran_list = Table.tableNew("tran_list"); Table fixResults = Table.tableNew("fixes"); //Create list of transactions tran_list.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tran_list.addRow(); tran_list.setInt(1, 1, 28502); //Option deal //Perform Reset index = 1020001; reset_date = 39200; //Reset Date from Reset tab in Deal Entry Screen fixResults = EndOfDay.resetDealsByTranListIndex(tran_list, index, reset_date, 0); if (Table.isTableValid(fixResults) == 1) { OConsole.oprint("\nSuccessfully Reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); fixResults.viewTable(); } else { OConsole.oprint("\nUnsuccessful in attempt to reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); } } }

### `resetDealsByQidTable`

```java
public static Table resetDealsByQidTable(int qid, Table fixings_table, int reset_date) throws OException
```

Resets the deals specified in the query for the given date and table of fixings data. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query ID of the query of transaction numbers to reset.
- fixings_table - The table of fixings data to use for the reset process. This table should be created
- reset_date - The date to reset the deals.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByQidTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int errorsInResets, numRows, qid, retVal, today; String from, todayStr, what, where, gsMessage; Table histPrices, resetInfo, resetTable, valIndexes, success, valIndexResetInfo, argt = Util.NULL_TABLE; histPrices = Table.tableNew("Historical Prices"); resetInfo = Table.tableNew("Reset Process Details"); resetTable = Table.tableNew("Reset Table"); valIndexes = Table.tableNew("Valuation Index Table"); success = Table.tableNew("Successful Resets"); //Retrieve Qid of transactions from a parameter script qid = argt.getInt("query_id",1); if (qid <= 0) { OConsole.oprint("\nNeed QID from Parameter script"); Util.exitFail(); } today = OCalendar.today(); todayStr = OCalendar.formatJdForDbAccess(today); what = "his.index_id, his.start_date, his.end_date" + ", his.yield_basis, his.ref_source source, his.price rate" + ", index_location"; from = "idx_def idx, idx_historical_prices his"; where = "his.reset_date = '" + todayStr + "'" + " and his.index_id = idx.index_id" + " and idx.db_status = 1" + " and idx.class = " + IDX_CLASS_ENUM.IDX_CLASS_DATEBASE_FWD.toInt(); try { DBaseTable.loadFromDbWithSQL(histPrices, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load daily indexes from the database"); Util.exitFail(); } resetTable = EndOfDay.createResetTable(); resetTable.addCol("index_location", COL_TYPE_ENUM.COL_INT); // Populate the reset table what = "index_id(index), start_date, end_date(date), yield_basis, source, rate, index_location"; resetTable.select(histPrices, what, "index_id GT 0"); // Fix deals resetInfo = EndOfDay.resetDealsByQidTable(qid, resetTable, today); // Check the Reset Info Table for Failures success.addCol("tran_num", COL_TYPE_ENUM.COL_INT); success.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); success.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); errorsInResets = 0; for (int rptRow = 1; rptRow <= resetInfo.getNumRows(); rptRow++) { if (resetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = resetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+ gsMessage); } } // ----------------------------------------------------------------------------- // NOW DO THE VAL CURVES what = "p.proj_index"; //, ab.tran_num, ab.deal_tracking_num"; from = "ab_tran ab, param_reset_header p, reset r, idx_def i, query_result q"; where = "r.reset_date = '" + todayStr + "'" + " and q.unique_id = " + qid + " and ab.toolset = 33" + " and q.query_result = ab.tran_num" + " and ab.ins_num = p.ins_num" + " and ab.ins_num = r.ins_num" + " and p.ins_num = r.ins_num" + " and p.param_seq_num = r.param_seq_num" + " and p.proj_index = i.index_id" + " and i.db_status = 1" + " and i.purpose = 9"; try { DBaseTable.loadFromDbWithSQL(valIndexes, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load valuation indexes from the database"); } valIndexes.makeTableUnique(); numRows = valIndexes.getNumRows(); if (numRows > 0) { for (int row = 1; row <= numRows; row++) { // Fix deals valIndexResetInfo = EndOfDay.resetDealsByQidIndex(qid, valIndexes.getInt(1, row), today, 0); if (resetInfo.getNumRows() == 0) { resetInfo.destroy(); resetInfo = valIndexResetInfo.cloneTable(); } valIndexResetInfo.copyRowAddAll(resetInfo); errorsInResets = 0; for (int rptRow = 1; rptRow <= valIndexResetInfo.getNumRows(); rptRow++) { if (valIndexResetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = valIndexResetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+gsMessage); } } valIndexResetInfo.destroy(); } } // ----------------------------------------------------------------------------- if (errorsInResets > 0) { OConsole.oprint("\nThere were " + errorsInResets + " errors in " + " the deal fixing process. See the Reset Report for details"); } else { OConsole.oprint("\nDeal fixing process completed with no errors"); } // Clean Up and Check for Errors histPrices.destroy(); resetInfo.destroy(); resetTable.destroy(); Query.clear(qid); } }

### `resetDealsByQidTable`

```java
public static Table resetDealsByQidTable(int qid, Table fixings_table, int reset_date, int fixing_service_id) throws OException
```

Resets the deals specified in the query for the given date and table of fixings data. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query ID of the query of transaction numbers to reset.
- fixings_table - The table of fixings data to use for the reset process. This table should be created using the createResetTable function.
- reset_date - The date to reset the deals.
- fixing_service_id - (Optional)The id of the fixing service to use for processing the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByQidTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int errorsInResets, numRows, qid, retVal, today; String from, todayStr, what, where, gsMessage; Table histPrices, resetInfo, resetTable, valIndexes, success, valIndexResetInfo, argt; argt = context.getArgumentsTable(); histPrices = Table.tableNew("Historical Prices"); resetInfo = Table.tableNew("Reset Process Details"); resetTable = Table.tableNew("Reset Table"); valIndexes = Table.tableNew("Valuation Index Table"); success = Table.tableNew("Successful Resets"); //Retrieve Qid of transactions from a parameter script qid = argt.getInt("query_id",1); if (qid <= 0) { OConsole.oprint("\nNeed QID from Parameter script"); Util.exitFail(); } today = OCalendar.today(); todayStr = OCalendar.formatJdForDbAccess(today); what = "his.index_id, his.start_date, his.end_date" + ", his.yield_basis, his.ref_source source, his.price rate" + ", index_location"; from = "idx_def idx, idx_historical_prices his"; where = "his.reset_date = '" + todayStr + "'" + " and his.index_id = idx.index_id" + " and idx.db_status = 1" + " and idx.class = " + IDX_CLASS_ENUM.IDX_CLASS_DATEBASE_FWD.toInt(); try { DBaseTable.loadFromDbWithSQL(histPrices, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load daily indexes from the database"); Util.exitFail(); } resetTable = EndOfDay.createResetTable(); resetTable.addCol("index_location", COL_TYPE_ENUM.COL_INT); // Populate the reset table what = "index_id(index), start_date, end_date(date), yield_basis, source, rate, index_location"; resetTable.select(histPrices, what, "index_id GT 0"); // Fix deals resetInfo = EndOfDay.resetDealsByQidTable(qid, resetTable, today, 0); // Check the Reset Info Table for Failures success.addCol("tran_num", COL_TYPE_ENUM.COL_INT); success.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); success.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); errorsInResets = 0; for (int rptRow = 1; rptRow <= resetInfo.getNumRows(); rptRow++) { if (resetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = resetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+ gsMessage); } } // ----------------------------------------------------------------------------- // NOW DO THE VAL CURVES what = "p.proj_index"; //, ab.tran_num, ab.deal_tracking_num"; from = "ab_tran ab, param_reset_header p, reset r, idx_def i, query_result q"; where = "r.reset_date = '" + todayStr + "'" + " and q.unique_id = " + qid + " and ab.toolset = 33" + " and q.query_result = ab.tran_num" + " and ab.ins_num = p.ins_num" + " and ab.ins_num = r.ins_num" + " and p.ins_num = r.ins_num" + " and p.param_seq_num = r.param_seq_num" + " and p.proj_index = i.index_id" + " and i.db_status = 1" + " and i.purpose = 9"; try { DBaseTable.loadFromDbWithSQL(valIndexes, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load valuation indexes from the database"); } valIndexes.makeTableUnique(); numRows = valIndexes.getNumRows(); if (numRows > 0) { for (int row = 1; row <= numRows; row++) { // Fix deals valIndexResetInfo = EndOfDay.resetDealsByQidIndex(qid, valIndexes.getInt(1, row), today, 0); if (resetInfo.getNumRows() == 0) { resetInfo.destroy(); resetInfo = valIndexResetInfo.cloneTable(); } valIndexResetInfo.copyRowAddAll(resetInfo); errorsInResets = 0; for (int rptRow = 1; rptRow <= valIndexResetInfo.getNumRows(); rptRow++) { if (valIndexResetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = valIndexResetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+gsMessage); } } valIndexResetInfo.destroy(); } } // ----------------------------------------------------------------------------- if (errorsInResets > 0) { OConsole.oprint("\nThere were " + errorsInResets + " errors in " + " the deal fixing process. See the Reset Report for details"); } else { OConsole.oprint("\nDeal fixing process completed with no errors"); } // Clean Up and Check for Errors histPrices.destroy(); resetInfo.destroy(); resetTable.destroy(); Query.clear(qid); } }

### `resetDealsByTranListTable`

```java
public static Table resetDealsByTranListTable( Table tran_list, Table fixings_table, int reset_date) throws OException
```

This function is used to perform the EOD fixings process in a script. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_list - A single column table with a column of type COL_TYPE_ENUM.COL_INT that contains the transaction numbers of the deals to fix.
- fixings_table - The table containing the information required to perform the fixings. See Comments for format.
- reset_date - The julian date for the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByTranListTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, fixing_service_id = 0; String date, what, from, where, sel_what, sel_where; Table reset_info, tran_list, fixings_table, fixing_report; today = OCalendar.today(); date = OCalendar.formatJdForDbAccess(today); // Get the validated deals that have a reset for today what = "reset.ins_num, reset.reset_date, reset.ristart_date," + "reset.riend_date, param_reset_header.reset_yield_basis,"+ "param_reset_header.ref_source, param_reset_header.proj_index_tenor," + "param_reset_header.proj_index, ab_tran.tran_num, reset.value_status"; from = "reset, param_reset_header, ab_tran"; where = "reset.ins_num = param_reset_header.ins_num and " + "reset.param_seq_num = param_reset_header.param_seq_num and " + "reset.param_reset_header_seq_num = param_reset_header.param_reset_header_seq_num and " + "reset.reset_date = '" + date + "' and " + "ab_tran.ins_num = reset.ins_num and ab_tran.trade_flag = 1 and " + "ab_tran.tran_status = 3 and reset.value_status = 2"; reset_info = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(reset_info, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database"); reset_info.destroy(); Util.exitFail(); } // get the distinct list of transaction numbers tran_list = Table.tableNew(); tran_list.select(reset_info, "DISTINCT, tran_num", "tran_num GT 0"); // Create the table to hold the information sel_what = "DISTINCT, proj_index(index), ristart_date(start_date), riend_date(date)," + "reset_yield_basis(yield_basis), ref_source(source), proj_index_tenor(tenor)"; sel_where = "ins_num GT 0"; fixings_table = EndOfDay.createResetTable(); fixings_table.select(reset_info, sel_what, sel_where); fixings_table.setColValInt("project_curve", 1); fixing_report = EndOfDay.resetDealsByTranListTable(tran_list, fixings_table, today); fixing_report.viewTable(); fixings_table.destroy(); tran_list.destroy(); fixing_report.destroy(); reset_info.destroy(); } }

### `resetDealsByTranListTable`

```java
public static Table resetDealsByTranListTable( Table tran_list, Table fixings_table, int reset_date, int fixing_service_id) throws OException
```

This function is used to perform the EOD fixings process in a script. This function does not cache deals. Each time you rerun with the same set of deals the memory usage should stay fairly constant. But, the function does load in indexes for the deals being reset. These curves do not get unloaded after the run as they are kept in memory. As a different set of trades is loaded, the screng will load the curves for those indexes and the static memory size will again increase. If there are many curves being loaded, the size of the screng may become substantial. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_list - A single column table with a column of type COL_TYPE_ENUM.COL_INT that contains the transaction numbers of the deals to fix.
- fixings_table - The table containing the information required to perform the fixings. See Comments for format.
- reset_date - The julian date for the fixings.
- fixing_service_id - (Optional)The id of the fixing service to use for processing the fixings.

**Returns:** A table of fixing information with the following format, which is common to all fixing functions. col 1: ins_num COL_TYPE_ENUM.COL_INT Instrument Number of the Deal col 2: tran_num COL_TYPE_ENUM.COL_INT Transaction Number of the Deal col 3: deal_num COL_TYPE_ENUM.COL_INT Deal Tracking Number of the Deal col 4: param_seq_num COL_TYPE_ENUM.COL_INT Parameter Sequence Number of the Deal col 5: reset_seq_num COL_TYPE_ENUM.COL_INT Reset Sequence Number of the Deal col 6: profile_seq_num COL_TYPE_ENUM.COL_INT Profile or Prh Sequence Number of the Deal col 7: value COL_TYPE_ENUM.COL_DOUBLE value of the fixing or payment col 8: spot_value COL_TYPE_ENUM.COL_DOUBLE value of the spot rate fixing col 9: info COL_TYPE_ENUM.COL_INT The unique of the operation performed on this record. See below for more details col 10: success COL_TYPE_ENUM.COL_INT Yes/No Value if the operation succeeded col 11: message COL_TYPE_ENUM.COL_STRING: Any special notes about the processing for this row. Reset Rate Fixing = 0 Profile Rate Fixing = 1 Notnl Fixing = 2 Payment Known =3 Spot Rate Fixing = 4 Pymt Event Known = 5 Missing Prior Reset = 6 Incremental Short Reset Fixing = 7 Incremental Rate Fixing = 8 Phycfc Payment Known = 9 Reset Notnl Fixing = 10 Profile Reset Fixing = 11 Phycfc Rebuild = 12 Volatility Error = 13 Pricing Error = 14 Missing Historical Error = 15 Pool Factor Modified = 16 CPR Modified = 17 WAC Rate Modified = 18

**Throws**
- OException

**AvsFunction:** EOD_ResetDealsByTranListTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, fixing_service_id = 0; String date, what, from, where, sel_what, sel_where; Table reset_info, tran_list, fixings_table, fixing_report; today = OCalendar.today(); date = OCalendar.formatJdForDbAccess(today); // Get the validated deals that have a reset for today what = "reset.ins_num, reset.reset_date, reset.ristart_date," + "reset.riend_date, param_reset_header.reset_yield_basis,"+ "param_reset_header.ref_source, param_reset_header.proj_index_tenor," + "param_reset_header.proj_index, ab_tran.tran_num, reset.value_status"; from = "reset, param_reset_header, ab_tran"; where = "reset.ins_num = param_reset_header.ins_num and " + "reset.param_seq_num = param_reset_header.param_seq_num and " + "reset.param_reset_header_seq_num = param_reset_header.param_reset_header_seq_num and " + "reset.reset_date = '" + date + "' and " + "ab_tran.ins_num = reset.ins_num and ab_tran.trade_flag = 1 and " + "ab_tran.tran_status = 3 and reset.value_status = 2"; reset_info = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(reset_info, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); reset_info.destroy(); Util.exitFail(); } // get the distinct list of transaction numbers tran_list = Table.tableNew(); tran_list.select(reset_info, "DISTINCT, tran_num", "tran_num GT 0"); // Create the table to hold the information sel_what = "DISTINCT, proj_index(index), ristart_date(start_date), riend_date(date)," + "reset_yield_basis(yield_basis), ref_source(source), proj_index_tenor(tenor)"; sel_where = "ins_num GT 0"; fixings_table = EndOfDay.createResetTable(); fixings_table.select(reset_info, sel_what, sel_where); fixings_table.setColValInt("project_curve", 1); fixing_report = EndOfDay.resetDealsByTranListTable(tran_list, fixings_table, today, fixing_service_id); fixing_report.viewTable(); fixings_table.destroy(); tran_list.destroy(); fixing_report.destroy(); reset_info.destroy(); } }

### `rollbackResetsByQid`

```java
public static int rollbackResetsByQid(int qid, int reset_date) throws OException
```

Rolls Back all of the fixings for the day given a transaction query of deals. It doesn't assume any deal statuses. This function produces a report file named "unfix.rst" which details the Roll back process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query ID of the query of transaction numbers to roll back.
- reset_date - The date to roll back deals.

**Returns:** This method returns 1 on success or <= 0 on a failure.

**Throws**
- OException

**AvsFunction:** EOD_RollbackResetsByQid

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_RollbackResetsByQid //Script Type: Main //Description: Rolls Back all of the fixings for the // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls Table argt = Util.NULL_TABLE; int today = OCalendar.today(); int qid = argt .getInt("QueryId", 1); EndOfDay.rollbackResetsByQid(qid, today); Util.exitSucceed(); } }

### `rollbackResetsByTranList`

```java
public static int rollbackResetsByTranList( Table tran_num_list, int reset_date) throws OException
```

Rolls back the fixings for the specified list of transactions and date. This function produces a report file named "unfix.rst" which details the Roll back process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num_list - A table with a column of transaction numbers to roll back.
- reset_date - The date to roll back deals.

**Returns:** This method returns 1 on success or <= 0 on a failure.

**Throws**
- OException

**AvsFunction:** EOD_RollbackResetsByTranList

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example rolls back a number of transactions by an interval // of seven days. String what, from, where; int today, last_week, rollback_retval; Table tran_list; tran_list = Table.tableNew(); what = "ab_tran.tran_num"; from = "ab_tran"; where = "ab_tran.tran_num < 20010"; today = OCalendar.today(); last_week = (today - 7); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); tran_list.destroy(); Util.exitFail(); } rollback_retval = EndOfDay.rollbackResetsByTranList(tran_list, last_week); OConsole.oprint(rollback_retval); } }

### `rollbackResetsByTranListIndex`

```java
public static int rollbackResetsByTranListIndex( Table tran_num_list, int index_id, int reset_date) throws OException
```

This function is used to rollback the resets for all of the deals in a list of transaction numbers for the index specified. This function produces a report file named "unfix.rst" which details the Roll back process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num_list - A table with a column of transaction numbers to roll back.
- index_id - The unique id of the index to roll back the fixings on.
- reset_date - The date to roll back deals.

**Returns:** This method returns 1 on success or <= 0 on a failure.

**Throws**
- OException

**AvsFunction:** EOD_RollbackResetsByTranListIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id, retval, today; String date_str, from, what, where; Table reset_info; today = OCalendar.today(); date_str = OCalendar.formatJdForDbAccess(today); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Get the deals that have a reset for today what = "ab_tran.tran_num"; from = "reset, param_reset_header, ab_tran"; where = "reset.ins_num = param_reset_header.ins_num and " + "reset.param_seq_num = param_reset_header.param_seq_num and " + "reset.param_reset_header_seq_num = param_reset_header.param_reset_header_seq_num and " + "reset.reset_date = '" + date_str + "' and " + "ab_tran.ins_num = reset.ins_num and ab_tran.trade_flag = 1 and " + "ab_tran.tran_status = 3 and reset.value_status = 1 and " + "param_reset_header.proj_index = " + Str.intToStr(index_id); reset_info = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); reset_info.destroy(); Util.exitFail(); } retval = EndOfDay.rollbackResetsByTranListIndex(reset_info, index_id, today); OConsole.oprint("Return of Rollback is " + retval + "\n"); reset_info.destroy(); } }

### `rollbackResetsByQidIndex`

```java
public static int rollbackResetsByQidIndex(int qid, int index_id, int reset_date) throws OException
```

This function is used to rollback the resets for all of the deals in a query for the index specified. This function produces a report file named "unfix.rst" which details the Roll back process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The query id of the query of transaction numbers to roll back.
- index_id - The unique id of the index to roll back the fixings on.
- reset_date - The date to roll back deals.

**Returns:** This method returns 1 on success or <= 0 on a failure.

**Throws**
- OException

**AvsFunction:** EOD_RollbackResetsByQidIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_RollbackResetsByQid //Script Type: Main //Description: Rolls Back all of the fixings for the // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls Table argt = Util.NULL_TABLE; int today = OCalendar.today(); int qid = argt .getInt("QueryId", 1); EndOfDay.rollbackResetsByQidIndex(qid, 102004, today); Util.exitSucceed(); } }

### `autoRollDates`

```java
public static int autoRollDates(int roll_business_date, int roll_trading_date, int roll_processing_date) throws OException
```

Rolls the specified system dates to the 'New' dates indicated on the Roll System Dates window in the Operations Manager. This function will only roll dates that are configured for automatic rolling via the Configure->Autoroll Configuration menu option on the Roll System Dates window. A date will be rolled only if the 'Minimum Hours Between Auto Rolls' requirement for the date (also part of the Autoroll Configuration) is satisfied. The EOD date is a system date that should be rolled either at the beginning of the EOD process or automatically when the system date is rolled. Security Privilege 899 (OPS_MGR_AUTO_ROLL_DATE) is required to run this function. If system date is greater than EOD date, EOD date will be rolled to match it, whether or not roll_EOD_date was non-zero. In v7.0R1 and above, If the user does not have security privilege "897 - Accept Trading Date Updates", turned on and the Business date is rolled then the Business day and the trading date will both roll. If the user has security privilege "897 - Accept Trading Date Updates", turned on and the Business date is rolled then the trading date will not roll but the business date will roll. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- roll_business_date - A flag to indicate whether or not the Business Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_trading_date - A flag to indicate whether or not the Trading Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_processing_date - A flag to indicate whether or not the Processing Date is to be rolled. 0=Do not roll the date. 1=Roll the date.

**Returns:** This method returns 1 on success or OLF_RETURN_SUCCEED.OLF_RETURN_APP_FAILURE on an error.

**Throws**
- OException

**AvsFunction:** SCRIPT_autoroll_dates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Before starting EOD process, roll the EOD Date to exclude // all trades executed after this point. EndOfDay.autoRollDates(0, 0, 0, 1); // Perform EOD processing... // When trading date rolls over EndOfDay.autoRollDates(0, 1, 0); // Roll System date } }

### `autoRollDates`

```java
public static int autoRollDates(int roll_business_date, int roll_trading_date, int roll_processing_date, int roll_EOD_date) throws OException
```

Rolls the specified system dates to the 'New' dates indicated on the Roll System Dates window in the Operations Manager. This function will only roll dates that are configured for automatic rolling via the Configure->Autoroll Configuration menu option on the Roll System Dates window. A date will be rolled only if the 'Minimum Hours Between Auto Rolls' requirement for the date (also part of the Autoroll Configuration) is satisfied. The EOD date is a system date that should be rolled either at the beginning of the EOD process or automatically when the system date is rolled. Security Privilege 899 (OPS_MGR_AUTO_ROLL_DATE) is required to run this function. If system date is greater than EOD date, EOD date will be rolled to match it, whether or not roll_EOD_date was non-zero. In v7.0R1 and above, If the user does not have security privilege "897 - Accept Trading Date Updates", turned on and the Business date is rolled then the Business day and the trading date will both roll. If the user has security privilege "897 - Accept Trading Date Updates", turned on and the Business date is rolled then the trading date will not roll but the business date will roll. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- roll_business_date - A flag to indicate whether or not the Business Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_trading_date - A flag to indicate whether or not the Trading Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_processing_date - A flag to indicate whether or not the Processing Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_EOD_date - In version V60+ only: The EOD date is used to set input_date on transactions, which can be used to control which day a trade is included in EOD processing. This allows the P&L to be calculated based on an day cutoff that does not necessarily match the calendar day, to better support global 24 hr trading. Zero means do nothing, non-zero means attempt to roll the specified date.

**Returns:** This method returns 1 on success or OLF_RETURN_SUCCEED.OLF_RETURN_APP_FAILURE on an error.

**Throws**
- OException

**AvsFunction:** SCRIPT_autoroll_dates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Before starting EOD process, roll the EOD Date to exclude // all trades executed after this point. EndOfDay.autoRollDates(0, 0, 0, 1); // Perform EOD processing... // When trading date rolls over EndOfDay.autoRollDates(0, 1, 0); // Roll System date } }

### `autoRollDates`

```java
public static int autoRollDates(int roll_business_date, int roll_trading_date, int roll_processing_date, int roll_EOD_date, int trading_location_id) throws OException
```

Rolls the specified system dates to the 'New' dates indicated on the Roll System Dates window in the Operations Manager. This function will only roll dates that are configured for automatic rolling via the Configure->Autoroll Configuration menu option on the Roll System Dates window. A date will be rolled only if the 'Minimum Hours Between Auto Rolls' requirement for the date (also part of the Autoroll Configuration) is satisfied. The EOD date is a system date that should be rolled either at the beginning of the EOD process or automatically when the system date is rolled. Security Privilege 899 (OPS_MGR_AUTO_ROLL_DATE) is required to run this function. If system date is greater than EOD date, EOD date will be rolled to match it, whether or not roll_EOD_date was non-zero. In v7.0R1 and above, If the user does not have security privilege "897 - Accept Trading Date Updates", turned on and the Business date is rolled then the Business day and the trading date will both roll. If the user has security privilege "897 - Accept Trading Date Updates", turned on and the Business date is rolled then the trading date will not roll but the business date will roll. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- roll_business_date - A flag to indicate whether or not the Business Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_trading_date - A flag to indicate whether or not the Trading Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_processing_date - A flag to indicate whether or not the Processing Date is to be rolled. 0=Do not roll the date. 1=Roll the date.
- roll_EOD_date - In version V60+ only: The EOD date is used to set input_date on transactions, which can be used to control which day a trade is included in EOD processing. This allows the P&L to be calculated based on an day cutoff that does not necessarily match the calendar day, to better support global 24 hr trading. Zero means do nothing, non-zero means attempt to roll the specified date.
- trading_location_id - Id number of the trading location to apply the date roll. Use -1 to use the current trading location

**Returns:** This method returns 1 on success or OLF_RETURN_SUCCEED.OLF_RETURN_APP_FAILURE on an error.

**Throws**
- OException

**AvsFunction:** SCRIPT_autoroll_dates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Before starting EOD process, roll the EOD Date to exclude // all trades executed after this point. EndOfDay.autoRollDates(0, 0, 0, 1); // Perform EOD processing... // When trading date rolls over EndOfDay.autoRollDates(0, 1, 0); // Roll System date } }

### `rollToDates`

```java
public static int rollToDates(int roll_to_business_date, int roll_to_trading_date, int roll_to_processing_date, int time_override) throws OException
```

Rolls the system's Business Date, Trading Date, and Processing Date to the dates specified. This function will only roll dates that are configured for automatic rolling via the Configure->Autoroll Configuration menu option on the Roll System Dates window. If time_override=0, a date will be rolled only if the 'Minimum Hours Between Auto Rolls' requirement for the date (also part of the Autoroll Configuration) is satisfied. The EOD date is a system date that should be rolled either at the beginning of the EOD process or automatically when the system date is rolled. Security Privilege 899 (OPS_MGR_AUTO_ROLL_DATE) is required to run this function. The Roll System Dates window is located on the Daily Operations tab of the Operations manager. The EOD date is used to set input_date on transactions, which can be used to control which day a trade is included in EOD processing. This allows the P&L to be calculated based on an day cutoff that does not necessarily match the calendar day, to better support global 24 hr trading. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- roll_to_business_date - The Julian date to which the system's Business Date is to be rolled. The date must be greater than the Current Business Date for the date roll to occur.
- roll_to_trading_date - The Julian date to which the system's Trading Date is to be rolled. The date must be greater than the Current Trading Date for the date roll to occur.
- roll_to_processing_date - The Julian date to which the system's Processing Date is to be rolled. The date must be greater than the Current Processing Date for the date roll to occur.
- time_override - A flag to indicate whether or not the 'Minimum Hours Between Consecutive Auto Rolls' configuration is to be considered when determining whether or not to roll the date. 0=Take the 'Minimum Hours' configuration into consideration. 1=Roll the date regardless of the 'Minimum Hours' configuration.

**Returns:** This method returns 1 on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_roll_to_dates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Define dates before running int roll_to_EOD_date = OCalendar.today(); int roll_to_business_date = OCalendar.today(); int roll_to_trading_date = OCalendar.today(); // To roll the EOD date EndOfDay.rollToDates(0, 0, 0, 0, roll_to_EOD_date); // To roll the business and trading dates EndOfDay.rollToDates(roll_to_business_date, roll_to_trading_date, 0); } }

### `rollToDates`

```java
public static int rollToDates(int roll_to_business_date, int roll_to_trading_date, int roll_to_processing_date, int time_override, int roll_to_EOD_date) throws OException
```

Rolls the system's Business Date, Trading Date, and Processing Date to the dates specified. This function will only roll dates that are configured for automatic rolling via the Configure->Autoroll Configuration menu option on the Roll System Dates window. If time_override=0, a date will be rolled only if the 'Minimum Hours Between Auto Rolls' requirement for the date (also part of the Autoroll Configuration) is satisfied. The EOD date is a system date that should be rolled either at the beginning of the EOD process or automatically when the system date is rolled. Security Privilege 899 (OPS_MGR_AUTO_ROLL_DATE) is required to run this function. The Roll System Dates window is located on the Daily Operations tab of the Operations manager. The EOD date is used to set input_date on transactions, which can be used to control which day a trade is included in EOD processing. This allows the P&L to be calculated based on an day cutoff that does not necessarily match the calendar day, to better support global 24 hr trading. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- roll_to_business_date - The Julian date to which the system's Business Date is to be rolled. The date must be greater than the Current Business Date for the date roll to occur.
- roll_to_trading_date - The Julian date to which the system's Trading Date is to be rolled. The date must be greater than the Current Trading Date for the date roll to occur.
- roll_to_processing_date - The Julian date to which the system's Processing Date is to be rolled. The date must be greater than the Current Processing Date for the date roll to occur.
- time_override - A flag to indicate whether or not the 'Minimum Hours Between Consecutive Auto Rolls' configuration is to be considered when determining whether or not to roll the date. 0=Take the 'Minimum Hours' configuration into consideration. 1=Roll the date regardless of the 'Minimum Hours' configuration.
- roll_to_EOD_date - V60 and above. This is not a required parameter, and it is not supported. It specifies what date you wish to roll the EOD date to if it is non-zero. It is ignored if the value is zero.

**Returns:** This method returns 1 on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_roll_to_dates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Define dates before running int roll_to_EOD_date = OCalendar.today(); int roll_to_business_date = OCalendar.today(); int roll_to_trading_date = OCalendar.today(); // To roll the EOD date EndOfDay.rollToDates(0, 0, 0, 0, roll_to_EOD_date); // To roll the business and trading dates EndOfDay.rollToDates(roll_to_business_date, roll_to_trading_date, 0, 0); } }

### `rollToDates`

```java
public static int rollToDates(int roll_to_business_date, int roll_to_trading_date, int roll_to_processing_date, int time_override, int roll_to_EOD_date, int trading_location_id) throws OException
```

Rolls the system's Business Date, Trading Date, and Processing Date to the dates specified. This function will only roll dates that are configured for automatic rolling via the Configure->Autoroll Configuration menu option on the Roll System Dates window. If time_override=0, a date will be rolled only if the 'Minimum Hours Between Auto Rolls' requirement for the date (also part of the Autoroll Configuration) is satisfied. The EOD date is a system date that should be rolled either at the beginning of the EOD process or automatically when the system date is rolled. Security Privilege 899 (OPS_MGR_AUTO_ROLL_DATE) is required to run this function. The Roll System Dates window is located on the Daily Operations tab of the Operations manager. The EOD date is used to set input_date on transactions, which can be used to control which day a trade is included in EOD processing. This allows the P&L to be calculated based on an day cutoff that does not necessarily match the calendar day, to better support global 24 hr trading. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- roll_to_business_date - The Julian date to which the system's Business Date is to be rolled. The date must be greater than the Current Business Date for the date roll to occur.
- roll_to_trading_date - The Julian date to which the system's Trading Date is to be rolled. The date must be greater than the Current Trading Date for the date roll to occur.
- roll_to_processing_date - The Julian date to which the system's Processing Date is to be rolled. The date must be greater than the Current Processing Date for the date roll to occur.
- time_override - A flag to indicate whether or not the 'Minimum Hours Between Consecutive Auto Rolls' configuration is to be considered when determining whether or not to roll the date. 0=Take the 'Minimum Hours' configuration into consideration. 1=Roll the date regardless of the 'Minimum Hours' configuration.
- roll_to_EOD_date - V60 and above. This is not a required parameter, and it is not supported. It specifies what date you wish to roll the EOD date to if it is non-zero. It is ignored if the value is zero.
- trading_location_id - Id number of the trading location to apply the date roll. Use -1 to use the current trading location

**Returns:** This method returns 1 on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_roll_to_dates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Define dates before running int roll_to_EOD_date = OCalendar.today(); int roll_to_business_date = OCalendar.today(); int roll_to_trading_date = OCalendar.today(); // To roll the EOD date EndOfDay.rollToDates(0, 0, 0, 0, roll_to_EOD_date); // To roll the business and trading dates EndOfDay.rollToDates(roll_to_business_date, roll_to_trading_date, 0, 0); } }

### `generateInventory`

```java
public static int generateInventory(int bunit) throws OException
```

Runs the Generate Inventory process for the business unit specified. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The party id of the internal business for which inventory is to be generated.

**Throws**
- OException

**AvsFunction:** EOD_Generate_Inventory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This excerpt is from STD_EOD_Generate_Inventory.mls. int bunit; Table argt = Util.NULL_TABLE; String business_unit_string; for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); try { EndOfDay.generateInventory(bunit); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Inventory fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("\n-->Completed EOD Generate Inventory\n"); Util.exitSucceed(); } } }

### `generateInventory`

```java
public static int generateInventory(int bunit, int calendar_flag) throws OException
```

Runs the Generate Inventory process for the business unit specified. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The party id of the internal business for which inventory is to be generated.
- calendar_flag - is a TRUE or FALSE indicator to say whether to run to next business day or next calendar day. (The default is False).

**Throws**
- OException

**AvsFunction:** EOD_Generate_Inventory_Calendar

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This excerpt is from STD_EOD_Generate_Inventory.mls. int bunit; Table argt = Util.NULL_TABLE; String business_unit_string; for (int x = 1; x <= argt.getNumRows(); x++) { bunit = argt.getInt(1, x); try { EndOfDay.generateInventory(bunit, 1); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Inventory fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("\n-->Completed EOD Generate Inventory\n"); Util.exitSucceed(); } } }

### `positionProcessing`

```java
public static int positionProcessing(int bunit, Table table) throws OException
```

Runs the EOD Position Processing process for the specified business unit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The unique id of an internal business unit containing positions to process.
- table - A newly allocated table to hold information about unprocessed positions.

**Returns:** This method returns 1 on success of throws an OException on failure.

**Throws**
- OException

**AvsFunction:** EOD_Position_Processing

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int y; int bunit; String bunit_name; String table_title; String report_title; String file_name; Table t; Table argt = Util.NULL_TABLE; OConsole.oprint("\n-->Begin EOD Position Processing"); argt.setColFormatAsRef(1, SHM_USR_TABLES_ENUM.PARTY_TABLE); argt.formatSetWidth("bunit", 20); argt.setColTitle("bunit", "Business Unit"); argt.printTable(); for (int x = 1; x <= argt.getNumRows(); x++) { bunit = argt.getInt(1,x); t = Table.tableNew(); try { EndOfDay.positionProcessing(bunit,t); } catch (OException exception) { OConsole.oprint("Position Processing Failure\n"); Util.exitFail(); } OConsole.oprint("Position Processing Success\n"); // Note: t is a table of Delivery Events that have not been completely processed * // * Events are flagged as exceptions if they have an invalid ending account (Settlement Account) * // * 1) internal_conf_status or external_conf_status are not "Known" * // * 2) Valid Settlement Instructions have not been assigned to the corresponding Transaction bunit_name = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); table_title = "Delivery Events Pending"; report_title = "Delivery Events Exception Report for " + bunit_name; file_name = "Delivery Events Exception Report for " + bunit_name + ".exc"; // If we don't care about certain Settlements updating Nostro Accounts remove them from the exception report y = t.getNumRows(); for (int z = y; z >= 1; z--) { if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_CRUDE_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_NATGAS_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_OIL_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_FUEL_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_ELECTRICITY_DELIVERY.toInt()) { t.delRow(z); } } } } }

### `matureTrades`

```java
public static int matureTrades(int bunit) throws OException
```

Matures all deals (i.e. changes the tran_status to Matured) for the given internal business unit that have a close event dateless than or equal to the Current System Date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The party id of the internal business unit for which deals are to be matured.

**Returns:** This method will return 1 on success or throw an OException on a failure

**Throws**
- OException

**AvsFunction:** EOD_Mature_Trades

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_Mature_Trades.mls. String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt = Util.NULL_TABLE; // SET mature_up_to_this_date date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades"); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++) { try { EndOfDay.matureTrades(argt.getInt( 1, bunit_loop)); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("Mature Trades Successful\n"); } } }

### `matureTrades`

```java
public static int matureTrades(int bunit, int crntd) throws OException
```

Matures all deals (i.e. changes the tran_status to Matured) for the given internal business unit that have a close event dateless than or equal to the specified date. Defaults to the Current System Date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The party id of the internal business unit for which deals are to be matured.
- crntd - (optional, default=0) The Julian date used to determine if a deal should be matured. Deals having a close event on or before this date will be matured. The date specified cannot be greater than the current system date. If omitted, the user's Current Date will be used.

**Returns:** This method will return 1 on success or throw an OException on a failure

**Throws**
- OException

**AvsFunction:** EOD_Mature_Trades

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_Mature_Trades.mls. String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt = Util.NULL_TABLE; // SET mature_up_to_this_date date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades closing up to and including " + date_string); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++) { try { EndOfDay.matureTrades(argt.getInt( 1, bunit_loop), mature_up_to_this_date); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("Mature Trades Successful\n"); } } }

### `matureMasterIns`

```java
public static int matureMasterIns() throws OException
```

Matures all shared master instruments that have a maturity date less than the date parameter passed into the function, and that have a tran_status of validated. Maturing an instrument changes the tran_status to Matured. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method will return 1 on success or throw an OException on a failure

**Throws**
- OException

**AvsFunction:** EOD_Mature_Master_Ins

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { EndOfDay.matureMasterIns(); } catch (OException exception) { OConsole.oprint("EndOfDay.matureMasterIns() failed\n"); Util.exitFail(); } OConsole.oprint("EndOfDay.matureMasterIns() succeeded\n"); } }

### `matureMasterIns`

```java
public static int matureMasterIns(int crntd) throws OException
```

Matures all shared master instruments that have a maturity date less than the date parameter passed into the function, and that have a tran_status of validated. Maturing an instrument changes the tran_status to Matured. The Julian date used to determine if a deal should be matured. In V7.0R1 and below, deals that have a mat_date < retain_date will be matured. In V8.0R1 and above, deals that have a mat_date <= retain_date will be matured. The deafult = 0. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- crntd - A julian date. Only deals with a maturity date before this date are matured.

**Returns:** This method will return 1 on success or throw an OException on a failure.

**Throws**
- OException

**AvsFunction:** EOD_Mature_Master_Ins

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { EndOfDay.matureMasterIns(36144); } catch (OException exception) { OConsole.oprint("EndOfDay.matureMasterIns() failed\n"); Util.exitFail(); } OConsole.oprint("EndOfDay.matureMasterIns() succeeded\n"); } }

### `matureTradesByPortfolio`

```java
public static int matureTradesByPortfolio(int pfolio) throws OException
```

Matures all deals (i.e. changes the tran_status to Matured) in the specified portfolio that have a close event date less than or equal to the user's Current Date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The id of the portfolio for which deals are to be matured.

**Returns:** This method will return 1 on success or throw an OException on a failure

**Throws**
- OException

**AvsFunction:** EOD_Mature_Trades_By_Portfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, pfolio; pfolio = Ref.GetValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Energy"); retval = EndOfDay.matureTradesByPortfolio(pfolio); OConsole.oprint (retval); } }

### `fxMarkToMarket`

```java
public static int fxMarkToMarket() throws OException
```

The eodFXMarkToMarket function computes special end of day FX results that are used in the position page ("Report") display of the FX blotter. These results are entirely separate from the standard results, and there are currently no script functions available to access them. They are stored in the database tables fx_result_header and fx_result_blob. The fields on the fx position page that these results affect are all of the "Today GL" fields, the "Yes(terday) GL" fields, the "MTD GL" fields, the "YTD GL" fields, and the "LTD GL" fields. If the FX results are not run at the end of every day, these field displays will not be accurate. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** EOD_FX_MarkToMarket

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { EndOfDay.fxMarkToMarket(); } catch (OException exception) { OConsole.oprint("\nERROR----> EndOfDay.fxMarkToMarket Failed <----\n"); Util.exitFail(); } OConsole.oprint("\n-->Completed EOD FX MarkToMarket\n"); Util.exitSucceed(); } }

### `updateBarInventory`

```java
public static int updateBarInventory() throws OException
```

This function is used to update the precious metals bar inventory. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** EOD_Update_Bar_Inventory

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Report Description: EOD script to make bars available if they are to // be delivered tomorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); try { EndOfDay.updateBarInventory(); } catch (OException exception) { OConsole.oprint("Failure to Update Bar Inventory\n"); Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }

### `updateBarInventory`

```java
public static int updateBarInventory(int calendar_flag) throws OException
```

This function is used to update the precious metals bar inventory on a specified calendar date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- calendar_flag - specifies when to update the bar inventory.

**Throws**
- OException

**AvsFunction:** EOD_Update_Bar_Inventory_Calendar

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Report Description: EOD script to make bars available if they are to // be delivered tomorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); try { EndOfDay.updateBarInventory(0); } catch (OException exception) { OConsole.oprint("Failure to Update Bar Inventory\n"); Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }

### `getRollTranTable`

```java
public static Table getRollTranTable(int date, int tran_num, double price, double position) throws OException
```

Creates a table of trades to be processed. These trades are rolled into from an expiring ComFut that settles by rolling over. Used in EOD processing in STD_EOD_ComFut_Roll_Trades.mls. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - Today's date.
- tran_num - Tran num of trade that is expiring.
- price - Price to set on each trade, if it is 0 or below 0, the MID price is pulled from the market curve for the expiration date of this new trade.
- position - Position to set on each trade.

**Throws**
- OException

**AvsFunction:** EOD_Get_Roll_Tran_Table

### `comFutGetRollEvents`

```java
public static Table comFutGetRollEvents(int date) throws OException
```

Creates an table of events that meet the criteria of ComFuts that are expiring and are supposed to settle by rolling into new trades. Used in EOD processing in STD_EOD_ComFut_Roll_Trades.mls. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - Today's date, will do all dates up to and including date.

**Returns:** This method returns a table of roll vents for the specified date.

**Throws**
- OException

**AvsFunction:** EOD_ComFut_Get_Roll_Events

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int roll_up_to_this_date = OCalendar.today(); // puts events that match criteria of comfut trades that must be rolled at // expiration_date of today into event_table try { EndOfDay.comFutGetRollEvents(roll_up_to_this_date); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); } }

### `setRollTranSourcesTable`

```java
public static int setRollTranSourcesTable( Table trade_table, Table sources_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_table -
- sources_table -

**Throws**
- OException

**AvsFunction:** EOD_SetRollTranSourcesTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trade_table, tran_num_table = Util.NULL_TABLE; int tran_num, roll_up_to_this_date; double price = 0, position = 0; roll_up_to_this_date = 36890; for (int i = 1; i <= tran_num_table.getNumRows(); i++) { tran_num = tran_num_table.getInt("tran_num", i); trade_table = EndOfDay.getRollTranTable(roll_up_to_this_date, tran_num, price, position); if (trade_table != Util.NULL_TABLE) { EndOfDay.setRollTranSourcesTable(trade_table, tran_num_table); } } } }

### `comFutProcessRollTranTable`

```java
@Deprecated public static int comFutProcessRollTranTable(int event_num, int parent_tran_num, int parent_ins_num, Table tran_array_table) throws OException
```

Deprecated.

**Parameters**
- event_num - Event num of trade that was being rolled.
- parent_tran_num - Original trade tran num.
- parent_ins_num - Original trade ins num.
- tran_array_table - Trades that were generated by calling eodGetRollTranTable and are ready to be booked.

**Throws**
- OException

**AvsFunction:** EOD_ComFut_Process_Roll_Tran_Table_Deprecated

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_ComFut_Roll_Trades. Table tran_num_table = Util.NULL_TABLE, trade_table = Util.NULL_TABLE; int retval, event_num = 0, tran_num = 0, ins_num = 0; double avg_price = 0; if (Table.isTableValid(tran_num_table) != 0) { retval = EndOfDay.comFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); if ((retval > 0) && (avg_price > 0)) { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } } else { retval = EndOfDay.comFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } } }

### `comFutProcessMultiEventRollTranTable`

```java
public static int comFutProcessMultiEventRollTranTable( Table tran_event_table, int parent_ins_num, Table tran_table) throws OException
```

The function does roll over process for multiple ComFuts. This function should be used when rolling multiple ComFut deals by aggregating the positions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_event_table - Expiring events table
- parent_ins_num - parent instrument number
- tran_table - Rollover trans table.

**Throws**
- OException

**AvsFunction:** EOD_ComFutProcessMultiEventRollTranTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trade_table, tran_num_table = Util.NULL_TABLE; int i, row, numrows, retval, num_trade_rows, toolset, tran_num = 0, roll_up_to_this_date = 0, event_num = 0, ins_num = 0; double price = 0, position = 0; String ticker, reference; Transaction tran; // builds a table of trades that will be booked as a result of the // original trade expiring (ins_numbers are pulled off of ins_settle_rollover table) if (Table.isTableValid(tran_num_table) != 0) { tran_num = tran_num_table.getInt("tran_num", 1); } trade_table = EndOfDay.getRollTranTable(roll_up_to_this_date, tran_num, price, position); // IF YOU WANT TO CHANGE ANYTHING ON THE TRADES BEING BOOKED, YOU SHOULD DO IT // NOW - transactions are in column 1 on each row if (Table.isTableValid(trade_table) != 0) { num_trade_rows = trade_table.getNumRows(); for (i = 1; i <= num_trade_rows; i++ ) { // I am changing reference field on generated trades to be holding // ticker appended by '-Roll' for ComFuts and reference appended by - Roll for Comphys tran = trade_table.getTran(1, i); toolset = tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt(), 0, ""); if (toolset == TOOLSET_ENUM.COM_FUT_TOOLSET.toInt()) { ticker = tran.getField(TRANF_FIELD.TRANF_TICKER.toInt(), 0, ""); reference = ticker + "-Roll"; tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", reference); } } // process trades in trade table and reset the original event internal_conf_status // to known. All new trades are created with open event as an FUTURES_DELIVERY_OPEN event if (Table.isTableValid(tran_num_table) != 0) { try { EndOfDay.comFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); } catch (OException exception) { OConsole.oprint ("\n-->EOD Generate ComFut Roll Failed Processing for tran: " + tran_num + "\n"); trade_table.destroy(); Util.exitFail(); } } else { try { EndOfDay.comFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } catch (OException exception) { OConsole.oprint ("\n-->EOD Generate ComFut Roll Failed Processing for tran: " + tran_num + "\n"); trade_table.destroy(); Util.exitFail(); } } trade_table.destroy(); } } }

### `updateCorporateActions`

```java
public static int updateCorporateActions() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** EOD_Update_Corporate_Actions

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); try { EndOfDay.updateCorporateActions(); } catch (OException exception) { OConsole.oprint("Updated Corporate Actions Failure\n"); Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }

### `updateCorporateActions`

```java
public static int updateCorporateActions(int processing_option) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- processing_option -

**Throws**
- OException

**AvsFunction:** EOD_Update_Corporate_Actions

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); try { EndOfDay.updateCorporateActions(1); } catch (OException exception) { OConsole.oprint("Updated Corporate Actions Failure\n"); Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }

### `updateCorporateActions`

```java
public static int updateCorporateActions(int processing_option, int processing_date) throws OException
```

The Corporate Actions module is currently supported only for the Equity toolset. This function allows users the ability to create corporate actions such as dividends. This function can be used to set the action to Complete if the record date of the action is equal to the current date. The tables: corp_actions and corp_actions_h will be updated. In V81r1, two optional parameters have been added that allow the user to specify which dates to compare in orderto decide if a corporate action should be processed. This function is used in the script: STD_EOD_Generate_Inventory.mls. This is a standard EOD script and should only be run after STD_EOD_Position_Processing to make sure deals have been settled correctly. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- processing_option - This determines which date to use when deciding if a corporate action should be processed. 0, use the record date (this is current functionality) 1, use 1 good business day before the ex-date The default is 0, leaving existing functionality intact. Anything other then a 0 or 1 will be processed using the default, record date.
- processing_date - This overrides using the current date for comparison Use processing date to compare to the date in 1). The default processing date is "current date", leaving existing functionality intact

**Throws**
- OException

**AvsFunction:** EOD_Update_Corporate_Actions

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); julian_date = OCalendar.convertYYYYMMDDToJd("20070115"); //Compare julian_date to day before ex-date. try { EndOfDay.updateCorporateActions(1, julian_date); } catch (OException exception) { OConsole.oprint("Updated Corporate Actions Failure\n"); Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }

### `comFutProcessRollTranTable`

```java
public static int comFutProcessRollTranTable(long event_num, int parent_tran_num, int parent_ins_num, Table tran_array_table) throws OException
```

Takes a table of trades and books them to new as 1 group. Also changes event status on existing event to know and sets new trade open event to Futures Delivery Open. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - Event num of trade that was being rolled.
- parent_tran_num - Original trade tran num.
- parent_ins_num - Original trade ins num.
- tran_array_table - Trades that were generated by calling eodGetRollTranTable and are ready to be booked.

**Returns:** OLF_RETURN_SUCCEED if successful.

**Throws**
- OException

**AvsFunction:** EOD_ComFut_Process_Roll_Tran_Table

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_ComFut_Roll_Trades. Table tran_num_table = Util.NULL_TABLE, trade_table = Util.NULL_TABLE; int retval, tran_num = 0, ins_num = 0; long event_num = 0; double avg_price = 0; if (Table.isTableValid(tran_num_table) != 0) { retval = EndOfDay.comFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); if ((retval > 0) && (avg_price > 0)) { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } } else { retval = EndOfDay.comFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } } }

### `createResetTable`

```java
public static Table createResetTable() throws OException
```

Creates a table to be used by the resetDealsByQidTable () and resetDealsByTranListTable () functions. The returned table will contain columns for index - COL_INT: The index used for fixings. start_date - COL_INT: The start date of the fixing. date - COL_INT: The reset date of the fixing. yield_basis - COL_INT: The yield basis used for fixings. source - COL_INT: The reference source used for fixings. tenor - COL_INT: The index tenor used for fixings. rate - COL_DOUBLE: The rate to be applied for the fixing. project_curve - COL_INT: True/False flag to specify if the rate should come from the curve or from the value specified in the rate field. index_location - COL_INT: The index location used for fixings. underlying_tran - COL_INT: The underlying tran number for projector fixing. projector_id - COL_INT: The projector id used for fixings. If the add_ins_num_column flag is set to TRUE, an additional column will be added to the table: ins_num - COL_INT: The instrument number of the Bond ABS instrument to be fixed. If the add_prepay_rate_column flag is set to TRUE, an additional column will be added to the table: prepay_speed - COL_DOUBLE: The new prepay speed to be set on the Bond ABS instrument. If the add_wac_rate_column is set to TRUE, an addtional column will be added to the table: wac_rate - COL_DOUBLE: The new weighted average coupon rate to be set on the Bond ABS instrument. MINIMUM_SYSTEM_VERSION: V82R1 SPECIFIC_CONTEXT: This function is used by the resetDealsByQidTable () and resetDealsByTranListTable () functions as a parameter table.

**Returns:** A newly allocated table representing the instrument fixings reset table will be returned on success. A NULL table will be returned on failure.

**Throws**
- OException - OExceptions are thrown under the following conditions: Adding a prepay column or wac rate column without specifying the ins num column. Adding a prepay column when the AB_ABS_ALT_PREPAY_RATE_PROJ_BEHAVIOR environment variable is not set to TRUE.

**AvsFunction:** SCRIPT_EOD_CreateResetTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example uses EndOfDay.createResetTable to create an empty table //that can be used by other EOD functions. Table reset_table; reset_table = EndOfDay.createResetTable(); reset_table.viewTable(); reset_table.destroy(); } }

### `createResetTable`

```java
public static Table createResetTable(int add_ins_num_column) throws OException
```

Creates a table to be used by the resetDealsByQidTable () and resetDealsByTranListTable () functions. The returned table will contain columns for index - COL_INT: The index used for fixings. start_date - COL_INT: The start date of the fixing. date - COL_INT: The reset date of the fixing. yield_basis - COL_INT: The yield basis used for fixings. source - COL_INT: The reference source used for fixings. tenor - COL_INT: The index tenor used for fixings. rate - COL_DOUBLE: The rate to be applied for the fixing. project_curve - COL_INT: True/False flag to specify if the rate should come from the curve or from the value specified in the rate field. index_location - COL_INT: The index location used for fixings. underlying_tran - COL_INT: The underlying tran number for projector fixing. projector_id - COL_INT: The projector id used for fixings. If the add_ins_num_column flag is set to TRUE, an additional column will be added to the table: ins_num - COL_INT: The instrument number of the Bond ABS instrument to be fixed. If the add_prepay_rate_column flag is set to TRUE, an additional column will be added to the table: prepay_speed - COL_DOUBLE: The new prepay speed to be set on the Bond ABS instrument. If the add_wac_rate_column is set to TRUE, an addtional column will be added to the table: wac_rate - COL_DOUBLE: The new weighted average coupon rate to be set on the Bond ABS instrument. MINIMUM_SYSTEM_VERSION: V16 SPECIFIC_CONTEXT: This function is used by the resetDealsByQidTable () and resetDealsByTranListTable () functions as a parameter table.

**Parameters**
- add_ins_num_column - Flag to specify if the ins_num column should exist to support fixing of BOND-ABS instruments by instrument number

**Returns:** A newly allocated table representing the instrument fixings reset table will be returned on success. A NULL table will be returned on failure.

**Throws**
- OException - OExceptions are thrown under the following conditions: Adding a prepay column or wac rate column without specifying the ins num column. Adding a prepay column when the AB_ABS_ALT_PREPAY_RATE_PROJ_BEHAVIOR environment variable is not set to TRUE.

**AvsFunction:** SCRIPT_EOD_CreateResetTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example uses EndOfDay.createResetTable to create an empty table //that can be used by other EOD functions. Table reset_table; reset_table = EndOfDay.createResetTable(); reset_table.viewTable(); reset_table.destroy(); } }

### `createResetTable`

```java
public static Table createResetTable(int add_ins_num_column, int add_prepay_rate_column) throws OException
```

Creates a table to be used by the resetDealsByQidTable () and resetDealsByTranListTable () functions. The returned table will contain columns for index - COL_INT: The index used for fixings. start_date - COL_INT: The start date of the fixing. date - COL_INT: The reset date of the fixing. yield_basis - COL_INT: The yield basis used for fixings. source - COL_INT: The reference source used for fixings. tenor - COL_INT: The index tenor used for fixings. rate - COL_DOUBLE: The rate to be applied for the fixing. project_curve - COL_INT: True/False flag to specify if the rate should come from the curve or from the value specified in the rate field. index_location - COL_INT: The index location used for fixings. underlying_tran - COL_INT: The underlying tran number for projector fixing. projector_id - COL_INT: The projector id used for fixings. If the add_ins_num_column flag is set to TRUE, an additional column will be added to the table: ins_num - COL_INT: The instrument number of the Bond ABS instrument to be fixed. If the add_prepay_rate_column flag is set to TRUE, an additional column will be added to the table: prepay_speed - COL_DOUBLE: The new prepay speed to be set on the Bond ABS instrument. If the add_wac_rate_column is set to TRUE, an addtional column will be added to the table: wac_rate - COL_DOUBLE: The new weighted average coupon rate to be set on the Bond ABS instrument. MINIMUM_SYSTEM_VERSION: V16 SPECIFIC_CONTEXT: This function is used by the resetDealsByQidTable () and resetDealsByTranListTable () functions as a parameter table.

**Parameters**
- add_ins_num_column - Flag to specify if the ins_num column should exist to support fixing of BOND-ABS instruments by instrument number
- add_prepay_rate_column - Flag to specify if the prepay_rate column should exist to support fixing of prepay rates on BOND-ABS instruments

**Returns:** A newly allocated table representing the instrument fixings reset table will be returned on success. A NULL table will be returned on failure.

**Throws**
- OException - OExceptions are thrown under the following conditions: Adding a prepay column or wac rate column without specifying the ins num column. Adding a prepay column when the AB_ABS_ALT_PREPAY_RATE_PROJ_BEHAVIOR environment variable is not set to TRUE.

**AvsFunction:** SCRIPT_EOD_CreateResetTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example uses EndOfDay.createResetTable to create an empty table //that can be used by other EOD functions. Table reset_table; reset_table = EndOfDay.createResetTable(); reset_table.viewTable(); reset_table.destroy(); } }

### `createResetTable`

```java
public static Table createResetTable(int add_ins_num_column, int add_prepay_rate_column, int add_wac_rate_column) throws OException
```

Creates a table to be used by the resetDealsByQidTable () and resetDealsByTranListTable () functions. The returned table will contain columns for index - COL_INT: The index used for fixings. start_date - COL_INT: The start date of the fixing. date - COL_INT: The reset date of the fixing. yield_basis - COL_INT: The yield basis used for fixings. source - COL_INT: The reference source used for fixings. tenor - COL_INT: The index tenor used for fixings. rate - COL_DOUBLE: The rate to be applied for the fixing. project_curve - COL_INT: True/False flag to specify if the rate should come from the curve or from the value specified in the rate field. index_location - COL_INT: The index location used for fixings. underlying_tran - COL_INT: The underlying tran number for projector fixing. projector_id - COL_INT: The projector id used for fixings. If the add_ins_num_column flag is set to TRUE, an additional column will be added to the table: ins_num - COL_INT: The instrument number of the Bond ABS instrument to be fixed. If the add_prepay_rate_column flag is set to TRUE, an additional column will be added to the table: prepay_speed - COL_DOUBLE: The new prepay speed to be set on the Bond ABS instrument. If the add_wac_rate_column is set to TRUE, an addtional column will be added to the table: wac_rate - COL_DOUBLE: The new weighted average coupon rate to be set on the Bond ABS instrument. MINIMUM_SYSTEM_VERSION: V16 SPECIFIC_CONTEXT: This function is used by the resetDealsByQidTable () and resetDealsByTranListTable () functions as a parameter table.

**Parameters**
- add_ins_num_column - Flag to specify if the ins_num column should exist to support fixing of BOND-ABS instruments by instrument number
- add_prepay_rate_column - Flag to specify if the prepay_rate column should exist to support fixing of prepay rates on BOND-ABS instruments
- add_wac_rate_column - Flag to specify if the wac_rate column should exist to support fixing of wac rates on BOND-ABS instruments

**Returns:** A newly allocated table representing the instrument fixings reset table will be returned on success. A NULL table will be returned on failure.

**Throws**
- OException - OExceptions are thrown under the following conditions: Adding a prepay column or wac rate column without specifying the ins num column. Adding a prepay column when the AB_ABS_ALT_PREPAY_RATE_PROJ_BEHAVIOR environment variable is not set to TRUE.

**AvsFunction:** SCRIPT_EOD_CreateResetTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example uses EndOfDay.createResetTable to create an empty table //that can be used by other EOD functions. Table reset_table; reset_table = EndOfDay.createResetTable(); reset_table.viewTable(); reset_table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_ResetsDealsByQid //Script Type: Main //Description: Resets all of the indexes for a // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int x; int today; int qid; int errors_in_resets; String date_str; String log_file; String start_str; String end_str; String error_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); log_file = "Reset_Process.log"; Util.errorInitLog(log_file); start_str = "INFO: => Starting Reset Processing for " + date_str + ". <="; Util.errorWriteString(log_file, start_str); qid = argt.getInt( "QueryId",1); reset_info = EndOfDay.resetDealsByQid(qid, today); // Check the Reset Info Table for Failures errors_in_resets = 0; for (x = 1; x <= reset_info.getNumRows(); x++) { if (reset_info.getInt("success",x) == 0) errors_in_resets++; } if (errors_in_resets > 0) { error_str = "ERROR: => There were " + errors_in_resets + " errors in " + " the fixings process. See the Reset Report for details."; Util.errorWriteString(log_file, error_str); } else { error_str = "INFO: => Reset process completed with no errors. <="; Util.errorWriteString(log_file, error_str); } end_str = "INFO: => Finished Processing Resets. <="; Util.errorWriteString(log_file, end_str); // Clean Up and Check for Errors reset_info.destroy(); if (errors_in_resets > 0) { Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_ResetsDealsByQid //Script Type: Main //Description: Resets all of the indexes for a // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int x; int today; int qid; int fixing_service_id = 0; int errors_in_resets; String date_str; String log_file; String start_str; String end_str; String error_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); log_file = "Reset_Process.log"; Util.errorInitLog(log_file); start_str = "INFO: => Starting Reset Processing for " + date_str + ". <="; Util.errorWriteString(log_file, start_str); qid = argt.getInt("QueryId",1); reset_info = EndOfDay.resetDealsByQid(qid, today, fixing_service_id); // Check the Reset Info Table for Failures errors_in_resets = 0; for (x = 1; x <= reset_info.getNumRows(); x++) { if (reset_info.getInt("success", x) == 0) { errors_in_resets++; } } if (errors_in_resets > 0) { error_str = "ERROR: => There were " + errors_in_resets + " errors in " + " the fixings process. See the Reset Report for details."; Util.errorWriteString(log_file, error_str); } else { error_str = "INFO: => Reset process completed with no errors. <="; Util.errorWriteString(log_file, error_str); } end_str = "INFO: => Finished Processing Resets. <="; Util.errorWriteString(log_file, end_str); // Clean Up and Check for Errors reset_info.destroy(); if (errors_in_resets > 0) { Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Type: Main //Description: Resets deals in the specified query for specified index and date. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int today; int qid; String date_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); qid = argt .getInt("QueryId", 1); reset_info = EndOfDay.resetDealsByQidIndex(qid, 1020004, today); reset_info.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Type: Main //Description: Resets deals in the specified query for specified index and date. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls int today; int qid; int fixing_service_id = 0; String date_str; Table reset_info; Table argt = Util.NULL_TABLE; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); qid = argt .getInt("QueryId", 1); reset_info = EndOfDay.resetDealsByQidIndex(qid, 1020004, today, fixing_service_id); reset_info.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where, date_str; int today, fixing_service_id = 0; Table tran_list, reset_info; tran_list = Table.tableNew(); what = "ab_tran.tran_num"; from = "ab_tran"; where = "ab_tran.tran_num < 20010"; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); tran_list.destroy(); Util.exitFail(); } reset_info = EndOfDay.resetDealsByTranList(tran_list, today); reset_info.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where, date_str; int today, fixing_service_id = 0; Table tran_list, reset_info; tran_list = Table.tableNew(); what = "ab_tran.tran_num"; from = "ab_tran"; where = "ab_tran.tran_num < 20010"; today = OCalendar.today(); date_str = OCalendar.formatDateInt(today); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); tran_list.destroy(); Util.exitFail(); } reset_info = EndOfDay.resetDealsByTranList(tran_list, today, fixing_service_id); reset_info.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, index, reset_date; Table tran_list = Table.tableNew("tran_list"); Table fixResults = Table.tableNew("fixes"); //Create list of transactions tran_list.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tran_list.addRow(); tran_list.setInt(1, 1, 28502); //Option deal //Perform Reset index = 1020001; reset_date = 39200; //Reset Date from Reset tab in Deal Entry Screen fixResults = EndOfDay.resetDealsByTranListIndex(tran_list, index, reset_date); if (Table.isTableValid(fixResults) == 1) { OConsole.oprint("\nSuccessfully Reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); fixResults.viewTable(); } else { OConsole.oprint("\nUnsuccessful in attempt to reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, index, reset_date; Table tran_list = Table.tableNew("tran_list"); Table fixResults = Table.tableNew("fixes"); //Create list of transactions tran_list.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tran_list.addRow(); tran_list.setInt(1, 1, 28502); //Option deal //Perform Reset index = 1020001; reset_date = 39200; //Reset Date from Reset tab in Deal Entry Screen fixResults = EndOfDay.resetDealsByTranListIndex(tran_list, index, reset_date, 0); if (Table.isTableValid(fixResults) == 1) { OConsole.oprint("\nSuccessfully Reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); fixResults.viewTable(); } else { OConsole.oprint("\nUnsuccessful in attempt to reset Deals for index " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index) + " on " + OCalendar.formatJd(reset_date)); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int errorsInResets, numRows, qid, retVal, today; String from, todayStr, what, where, gsMessage; Table histPrices, resetInfo, resetTable, valIndexes, success, valIndexResetInfo, argt = Util.NULL_TABLE; histPrices = Table.tableNew("Historical Prices"); resetInfo = Table.tableNew("Reset Process Details"); resetTable = Table.tableNew("Reset Table"); valIndexes = Table.tableNew("Valuation Index Table"); success = Table.tableNew("Successful Resets"); //Retrieve Qid of transactions from a parameter script qid = argt.getInt("query_id",1); if (qid <= 0) { OConsole.oprint("\nNeed QID from Parameter script"); Util.exitFail(); } today = OCalendar.today(); todayStr = OCalendar.formatJdForDbAccess(today); what = "his.index_id, his.start_date, his.end_date" + ", his.yield_basis, his.ref_source source, his.price rate" + ", index_location"; from = "idx_def idx, idx_historical_prices his"; where = "his.reset_date = '" + todayStr + "'" + " and his.index_id = idx.index_id" + " and idx.db_status = 1" + " and idx.class = " + IDX_CLASS_ENUM.IDX_CLASS_DATEBASE_FWD.toInt(); try { DBaseTable.loadFromDbWithSQL(histPrices, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load daily indexes from the database"); Util.exitFail(); } resetTable = EndOfDay.createResetTable(); resetTable.addCol("index_location", COL_TYPE_ENUM.COL_INT); // Populate the reset table what = "index_id(index), start_date, end_date(date), yield_basis, source, rate, index_location"; resetTable.select(histPrices, what, "index_id GT 0"); // Fix deals resetInfo = EndOfDay.resetDealsByQidTable(qid, resetTable, today); // Check the Reset Info Table for Failures success.addCol("tran_num", COL_TYPE_ENUM.COL_INT); success.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); success.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); errorsInResets = 0; for (int rptRow = 1; rptRow <= resetInfo.getNumRows(); rptRow++) { if (resetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = resetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+ gsMessage); } } // ----------------------------------------------------------------------------- // NOW DO THE VAL CURVES what = "p.proj_index"; //, ab.tran_num, ab.deal_tracking_num"; from = "ab_tran ab, param_reset_header p, reset r, idx_def i, query_result q"; where = "r.reset_date = '" + todayStr + "'" + " and q.unique_id = " + qid + " and ab.toolset = 33" + " and q.query_result = ab.tran_num" + " and ab.ins_num = p.ins_num" + " and ab.ins_num = r.ins_num" + " and p.ins_num = r.ins_num" + " and p.param_seq_num = r.param_seq_num" + " and p.proj_index = i.index_id" + " and i.db_status = 1" + " and i.purpose = 9"; try { DBaseTable.loadFromDbWithSQL(valIndexes, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load valuation indexes from the database"); } valIndexes.makeTableUnique(); numRows = valIndexes.getNumRows(); if (numRows > 0) { for (int row = 1; row <= numRows; row++) { // Fix deals valIndexResetInfo = EndOfDay.resetDealsByQidIndex(qid, valIndexes.getInt(1, row), today, 0); if (resetInfo.getNumRows() == 0) { resetInfo.destroy(); resetInfo = valIndexResetInfo.cloneTable(); } valIndexResetInfo.copyRowAddAll(resetInfo); errorsInResets = 0; for (int rptRow = 1; rptRow <= valIndexResetInfo.getNumRows(); rptRow++) { if (valIndexResetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = valIndexResetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+gsMessage); } } valIndexResetInfo.destroy(); } } // ----------------------------------------------------------------------------- if (errorsInResets > 0) { OConsole.oprint("\nThere were " + errorsInResets + " errors in " + " the deal fixing process. See the Reset Report for details"); } else { OConsole.oprint("\nDeal fixing process completed with no errors"); } // Clean Up and Check for Errors histPrices.destroy(); resetInfo.destroy(); resetTable.destroy(); Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int errorsInResets, numRows, qid, retVal, today; String from, todayStr, what, where, gsMessage; Table histPrices, resetInfo, resetTable, valIndexes, success, valIndexResetInfo, argt; argt = context.getArgumentsTable(); histPrices = Table.tableNew("Historical Prices"); resetInfo = Table.tableNew("Reset Process Details"); resetTable = Table.tableNew("Reset Table"); valIndexes = Table.tableNew("Valuation Index Table"); success = Table.tableNew("Successful Resets"); //Retrieve Qid of transactions from a parameter script qid = argt.getInt("query_id",1); if (qid <= 0) { OConsole.oprint("\nNeed QID from Parameter script"); Util.exitFail(); } today = OCalendar.today(); todayStr = OCalendar.formatJdForDbAccess(today); what = "his.index_id, his.start_date, his.end_date" + ", his.yield_basis, his.ref_source source, his.price rate" + ", index_location"; from = "idx_def idx, idx_historical_prices his"; where = "his.reset_date = '" + todayStr + "'" + " and his.index_id = idx.index_id" + " and idx.db_status = 1" + " and idx.class = " + IDX_CLASS_ENUM.IDX_CLASS_DATEBASE_FWD.toInt(); try { DBaseTable.loadFromDbWithSQL(histPrices, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load daily indexes from the database"); Util.exitFail(); } resetTable = EndOfDay.createResetTable(); resetTable.addCol("index_location", COL_TYPE_ENUM.COL_INT); // Populate the reset table what = "index_id(index), start_date, end_date(date), yield_basis, source, rate, index_location"; resetTable.select(histPrices, what, "index_id GT 0"); // Fix deals resetInfo = EndOfDay.resetDealsByQidTable(qid, resetTable, today, 0); // Check the Reset Info Table for Failures success.addCol("tran_num", COL_TYPE_ENUM.COL_INT); success.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); success.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); errorsInResets = 0; for (int rptRow = 1; rptRow <= resetInfo.getNumRows(); rptRow++) { if (resetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = resetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+ gsMessage); } } // ----------------------------------------------------------------------------- // NOW DO THE VAL CURVES what = "p.proj_index"; //, ab.tran_num, ab.deal_tracking_num"; from = "ab_tran ab, param_reset_header p, reset r, idx_def i, query_result q"; where = "r.reset_date = '" + todayStr + "'" + " and q.unique_id = " + qid + " and ab.toolset = 33" + " and q.query_result = ab.tran_num" + " and ab.ins_num = p.ins_num" + " and ab.ins_num = r.ins_num" + " and p.ins_num = r.ins_num" + " and p.param_seq_num = r.param_seq_num" + " and p.proj_index = i.index_id" + " and i.db_status = 1" + " and i.purpose = 9"; try { DBaseTable.loadFromDbWithSQL(valIndexes, what, from, where); } catch (OException exception) { OConsole.oprint("\nCould not load valuation indexes from the database"); } valIndexes.makeTableUnique(); numRows = valIndexes.getNumRows(); if (numRows > 0) { for (int row = 1; row <= numRows; row++) { // Fix deals valIndexResetInfo = EndOfDay.resetDealsByQidIndex(qid, valIndexes.getInt(1, row), today, 0); if (resetInfo.getNumRows() == 0) { resetInfo.destroy(); resetInfo = valIndexResetInfo.cloneTable(); } valIndexResetInfo.copyRowAddAll(resetInfo); errorsInResets = 0; for (int rptRow = 1; rptRow <= valIndexResetInfo.getNumRows(); rptRow++) { if (valIndexResetInfo.getInt("success", rptRow) == 0) { errorsInResets++; gsMessage = valIndexResetInfo.getString("message", rptRow); gsMessage += ". The deal was not fixed and its Invoices will not be Regenerated"; OConsole.oprint("\n"+gsMessage); } } valIndexResetInfo.destroy(); } } // ----------------------------------------------------------------------------- if (errorsInResets > 0) { OConsole.oprint("\nThere were " + errorsInResets + " errors in " + " the deal fixing process. See the Reset Report for details"); } else { OConsole.oprint("\nDeal fixing process completed with no errors"); } // Clean Up and Check for Errors histPrices.destroy(); resetInfo.destroy(); resetTable.destroy(); Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, fixing_service_id = 0; String date, what, from, where, sel_what, sel_where; Table reset_info, tran_list, fixings_table, fixing_report; today = OCalendar.today(); date = OCalendar.formatJdForDbAccess(today); // Get the validated deals that have a reset for today what = "reset.ins_num, reset.reset_date, reset.ristart_date," + "reset.riend_date, param_reset_header.reset_yield_basis,"+ "param_reset_header.ref_source, param_reset_header.proj_index_tenor," + "param_reset_header.proj_index, ab_tran.tran_num, reset.value_status"; from = "reset, param_reset_header, ab_tran"; where = "reset.ins_num = param_reset_header.ins_num and " + "reset.param_seq_num = param_reset_header.param_seq_num and " + "reset.param_reset_header_seq_num = param_reset_header.param_reset_header_seq_num and " + "reset.reset_date = '" + date + "' and " + "ab_tran.ins_num = reset.ins_num and ab_tran.trade_flag = 1 and " + "ab_tran.tran_status = 3 and reset.value_status = 2"; reset_info = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(reset_info, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database"); reset_info.destroy(); Util.exitFail(); } // get the distinct list of transaction numbers tran_list = Table.tableNew(); tran_list.select(reset_info, "DISTINCT, tran_num", "tran_num GT 0"); // Create the table to hold the information sel_what = "DISTINCT, proj_index(index), ristart_date(start_date), riend_date(date)," + "reset_yield_basis(yield_basis), ref_source(source), proj_index_tenor(tenor)"; sel_where = "ins_num GT 0"; fixings_table = EndOfDay.createResetTable(); fixings_table.select(reset_info, sel_what, sel_where); fixings_table.setColValInt("project_curve", 1); fixing_report = EndOfDay.resetDealsByTranListTable(tran_list, fixings_table, today); fixing_report.viewTable(); fixings_table.destroy(); tran_list.destroy(); fixing_report.destroy(); reset_info.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, fixing_service_id = 0; String date, what, from, where, sel_what, sel_where; Table reset_info, tran_list, fixings_table, fixing_report; today = OCalendar.today(); date = OCalendar.formatJdForDbAccess(today); // Get the validated deals that have a reset for today what = "reset.ins_num, reset.reset_date, reset.ristart_date," + "reset.riend_date, param_reset_header.reset_yield_basis,"+ "param_reset_header.ref_source, param_reset_header.proj_index_tenor," + "param_reset_header.proj_index, ab_tran.tran_num, reset.value_status"; from = "reset, param_reset_header, ab_tran"; where = "reset.ins_num = param_reset_header.ins_num and " + "reset.param_seq_num = param_reset_header.param_seq_num and " + "reset.param_reset_header_seq_num = param_reset_header.param_reset_header_seq_num and " + "reset.reset_date = '" + date + "' and " + "ab_tran.ins_num = reset.ins_num and ab_tran.trade_flag = 1 and " + "ab_tran.tran_status = 3 and reset.value_status = 2"; reset_info = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(reset_info, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); reset_info.destroy(); Util.exitFail(); } // get the distinct list of transaction numbers tran_list = Table.tableNew(); tran_list.select(reset_info, "DISTINCT, tran_num", "tran_num GT 0"); // Create the table to hold the information sel_what = "DISTINCT, proj_index(index), ristart_date(start_date), riend_date(date)," + "reset_yield_basis(yield_basis), ref_source(source), proj_index_tenor(tenor)"; sel_where = "ins_num GT 0"; fixings_table = EndOfDay.createResetTable(); fixings_table.select(reset_info, sel_what, sel_where); fixings_table.setColValInt("project_curve", 1); fixing_report = EndOfDay.resetDealsByTranListTable(tran_list, fixings_table, today, fixing_service_id); fixing_report.viewTable(); fixings_table.destroy(); tran_list.destroy(); fixing_report.destroy(); reset_info.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_RollbackResetsByQid //Script Type: Main //Description: Rolls Back all of the fixings for the // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls Table argt = Util.NULL_TABLE; int today = OCalendar.today(); int qid = argt .getInt("QueryId", 1); EndOfDay.rollbackResetsByQid(qid, today); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example rolls back a number of transactions by an interval // of seven days. String what, from, where; int today, last_week, rollback_retval; Table tran_list; tran_list = Table.tableNew(); what = "ab_tran.tran_num"; from = "ab_tran"; where = "ab_tran.tran_num < 20010"; today = OCalendar.today(); last_week = (today - 7); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); tran_list.destroy(); Util.exitFail(); } rollback_retval = EndOfDay.rollbackResetsByTranList(tran_list, last_week); OConsole.oprint(rollback_retval); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id, retval, today; String date_str, from, what, where; Table reset_info; today = OCalendar.today(); date_str = OCalendar.formatJdForDbAccess(today); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Get the deals that have a reset for today what = "ab_tran.tran_num"; from = "reset, param_reset_header, ab_tran"; where = "reset.ins_num = param_reset_header.ins_num and " + "reset.param_seq_num = param_reset_header.param_seq_num and " + "reset.param_reset_header_seq_num = param_reset_header.param_reset_header_seq_num and " + "reset.reset_date = '" + date_str + "' and " + "ab_tran.ins_num = reset.ins_num and ab_tran.trade_flag = 1 and " + "ab_tran.tran_status = 3 and reset.value_status = 1 and " + "param_reset_header.proj_index = " + Str.intToStr(index_id); reset_info = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(tran_list, what, from, where); } catch (OException exception) { OConsole.oprint("Failed to load table from database."); reset_info.destroy(); Util.exitFail(); } retval = EndOfDay.rollbackResetsByTranListIndex(reset_info, index_id, today); OConsole.oprint("Return of Rollback is " + retval + "\n"); reset_info.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Name: STD_EOD_RollbackResetsByQid //Script Type: Main //Description: Rolls Back all of the fixings for the // day given a transaction query of deals. // It doesn't assume any deal statuses. //Parameter Script: STD_Adhoc_Parameter.mls //STD_SavedQueryParam.mls Table argt = Util.NULL_TABLE; int today = OCalendar.today(); int qid = argt .getInt("QueryId", 1); EndOfDay.rollbackResetsByQidIndex(qid, 102004, today); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Before starting EOD process, roll the EOD Date to exclude // all trades executed after this point. EndOfDay.autoRollDates(0, 0, 0, 1); // Perform EOD processing... // When trading date rolls over EndOfDay.autoRollDates(0, 1, 0); // Roll System date } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Define dates before running int roll_to_EOD_date = OCalendar.today(); int roll_to_business_date = OCalendar.today(); int roll_to_trading_date = OCalendar.today(); // To roll the EOD date EndOfDay.rollToDates(0, 0, 0, 0, roll_to_EOD_date); // To roll the business and trading dates EndOfDay.rollToDates(roll_to_business_date, roll_to_trading_date, 0); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Define dates before running int roll_to_EOD_date = OCalendar.today(); int roll_to_business_date = OCalendar.today(); int roll_to_trading_date = OCalendar.today(); // To roll the EOD date EndOfDay.rollToDates(0, 0, 0, 0, roll_to_EOD_date); // To roll the business and trading dates EndOfDay.rollToDates(roll_to_business_date, roll_to_trading_date, 0, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This excerpt is from STD_EOD_Generate_Inventory.mls. int bunit; Table argt = Util.NULL_TABLE; String business_unit_string; for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); try { EndOfDay.generateInventory(bunit); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Inventory fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("\n-->Completed EOD Generate Inventory\n"); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This excerpt is from STD_EOD_Generate_Inventory.mls. int bunit; Table argt = Util.NULL_TABLE; String business_unit_string; for (int x = 1; x <= argt.getNumRows(); x++) { bunit = argt.getInt(1, x); try { EndOfDay.generateInventory(bunit, 1); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Inventory fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("\n-->Completed EOD Generate Inventory\n"); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int y; int bunit; String bunit_name; String table_title; String report_title; String file_name; Table t; Table argt = Util.NULL_TABLE; OConsole.oprint("\n-->Begin EOD Position Processing"); argt.setColFormatAsRef(1, SHM_USR_TABLES_ENUM.PARTY_TABLE); argt.formatSetWidth("bunit", 20); argt.setColTitle("bunit", "Business Unit"); argt.printTable(); for (int x = 1; x <= argt.getNumRows(); x++) { bunit = argt.getInt(1,x); t = Table.tableNew(); try { EndOfDay.positionProcessing(bunit,t); } catch (OException exception) { OConsole.oprint("Position Processing Failure\n"); Util.exitFail(); } OConsole.oprint("Position Processing Success\n"); // Note: t is a table of Delivery Events that have not been completely processed * // * Events are flagged as exceptions if they have an invalid ending account (Settlement Account) * // * 1) internal_conf_status or external_conf_status are not "Known" * // * 2) Valid Settlement Instructions have not been assigned to the corresponding Transaction bunit_name = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); table_title = "Delivery Events Pending"; report_title = "Delivery Events Exception Report for " + bunit_name; file_name = "Delivery Events Exception Report for " + bunit_name + ".exc"; // If we don't care about certain Settlements updating Nostro Accounts remove them from the exception report y = t.getNumRows(); for (int z = y; z >= 1; z--) { if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_CRUDE_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_NATGAS_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_OIL_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_FUEL_DELIVERY.toInt()) { t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_ELECTRICITY_DELIVERY.toInt()) { t.delRow(z); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_Mature_Trades.mls. String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt = Util.NULL_TABLE; // SET mature_up_to_this_date date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades"); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++) { try { EndOfDay.matureTrades(argt.getInt( 1, bunit_loop)); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("Mature Trades Successful\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_Mature_Trades.mls. String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt = Util.NULL_TABLE; // SET mature_up_to_this_date date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades closing up to and including " + date_string); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++) { try { EndOfDay.matureTrades(argt.getInt( 1, bunit_loop), mature_up_to_this_date); } catch (OException exception) { business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: \n"); OConsole.oprint(business_unit_string); Util.exitFail(); } OConsole.oprint("Mature Trades Successful\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { EndOfDay.matureMasterIns(); } catch (OException exception) { OConsole.oprint("EndOfDay.matureMasterIns() failed\n"); Util.exitFail(); } OConsole.oprint("EndOfDay.matureMasterIns() succeeded\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { EndOfDay.matureMasterIns(36144); } catch (OException exception) { OConsole.oprint("EndOfDay.matureMasterIns() failed\n"); Util.exitFail(); } OConsole.oprint("EndOfDay.matureMasterIns() succeeded\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, pfolio; pfolio = Ref.GetValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Energy"); retval = EndOfDay.matureTradesByPortfolio(pfolio); OConsole.oprint (retval); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { EndOfDay.fxMarkToMarket(); } catch (OException exception) { OConsole.oprint("\nERROR----> EndOfDay.fxMarkToMarket Failed <----\n"); Util.exitFail(); } OConsole.oprint("\n-->Completed EOD FX MarkToMarket\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Report Description: EOD script to make bars available if they are to // be delivered tomorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); try { EndOfDay.updateBarInventory(); } catch (OException exception) { OConsole.oprint("Failure to Update Bar Inventory\n"); Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Report Description: EOD script to make bars available if they are to // be delivered tomorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); try { EndOfDay.updateBarInventory(0); } catch (OException exception) { OConsole.oprint("Failure to Update Bar Inventory\n"); Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int roll_up_to_this_date = OCalendar.today(); // puts events that match criteria of comfut trades that must be rolled at // expiration_date of today into event_table try { EndOfDay.comFutGetRollEvents(roll_up_to_this_date); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } OConsole.oprint("Function Success\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trade_table, tran_num_table = Util.NULL_TABLE; int tran_num, roll_up_to_this_date; double price = 0, position = 0; roll_up_to_this_date = 36890; for (int i = 1; i <= tran_num_table.getNumRows(); i++) { tran_num = tran_num_table.getInt("tran_num", i); trade_table = EndOfDay.getRollTranTable(roll_up_to_this_date, tran_num, price, position); if (trade_table != Util.NULL_TABLE) { EndOfDay.setRollTranSourcesTable(trade_table, tran_num_table); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_ComFut_Roll_Trades. Table tran_num_table = Util.NULL_TABLE, trade_table = Util.NULL_TABLE; int retval, event_num = 0, tran_num = 0, ins_num = 0; double avg_price = 0; if (Table.isTableValid(tran_num_table) != 0) { retval = EndOfDay.comFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); if ((retval > 0) && (avg_price > 0)) { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } } else { retval = EndOfDay.comFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trade_table, tran_num_table = Util.NULL_TABLE; int i, row, numrows, retval, num_trade_rows, toolset, tran_num = 0, roll_up_to_this_date = 0, event_num = 0, ins_num = 0; double price = 0, position = 0; String ticker, reference; Transaction tran; // builds a table of trades that will be booked as a result of the // original trade expiring (ins_numbers are pulled off of ins_settle_rollover table) if (Table.isTableValid(tran_num_table) != 0) { tran_num = tran_num_table.getInt("tran_num", 1); } trade_table = EndOfDay.getRollTranTable(roll_up_to_this_date, tran_num, price, position); // IF YOU WANT TO CHANGE ANYTHING ON THE TRADES BEING BOOKED, YOU SHOULD DO IT // NOW - transactions are in column 1 on each row if (Table.isTableValid(trade_table) != 0) { num_trade_rows = trade_table.getNumRows(); for (i = 1; i <= num_trade_rows; i++ ) { // I am changing reference field on generated trades to be holding // ticker appended by '-Roll' for ComFuts and reference appended by - Roll for Comphys tran = trade_table.getTran(1, i); toolset = tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt(), 0, ""); if (toolset == TOOLSET_ENUM.COM_FUT_TOOLSET.toInt()) { ticker = tran.getField(TRANF_FIELD.TRANF_TICKER.toInt(), 0, ""); reference = ticker + "-Roll"; tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", reference); } } // process trades in trade table and reset the original event internal_conf_status // to known. All new trades are created with open event as an FUTURES_DELIVERY_OPEN event if (Table.isTableValid(tran_num_table) != 0) { try { EndOfDay.comFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); } catch (OException exception) { OConsole.oprint ("\n-->EOD Generate ComFut Roll Failed Processing for tran: " + tran_num + "\n"); trade_table.destroy(); Util.exitFail(); } } else { try { EndOfDay.comFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } catch (OException exception) { OConsole.oprint ("\n-->EOD Generate ComFut Roll Failed Processing for tran: " + tran_num + "\n"); trade_table.destroy(); Util.exitFail(); } } trade_table.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); try { EndOfDay.updateCorporateActions(); } catch (OException exception) { OConsole.oprint("Updated Corporate Actions Failure\n"); Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); try { EndOfDay.updateCorporateActions(1); } catch (OException exception) { OConsole.oprint("Updated Corporate Actions Failure\n"); Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); julian_date = OCalendar.convertYYYYMMDDToJd("20070115"); //Compare julian_date to day before ex-date. try { EndOfDay.updateCorporateActions(1, julian_date); } catch (OException exception) { OConsole.oprint("Updated Corporate Actions Failure\n"); Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example is an excerpt from STD_EOD_ComFut_Roll_Trades. Table tran_num_table = Util.NULL_TABLE, trade_table = Util.NULL_TABLE; int retval, tran_num = 0, ins_num = 0; long event_num = 0; double avg_price = 0; if (Table.isTableValid(tran_num_table) != 0) { retval = EndOfDay.comFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); if ((retval > 0) && (avg_price > 0)) { Closeout.tableCloseoutTrade(tran_num_table, 1, 0); } } else { retval = EndOfDay.comFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example uses EndOfDay.createResetTable to create an empty table //that can be used by other EOD functions. Table reset_table; reset_table = EndOfDay.createResetTable(); reset_table.viewTable(); reset_table.destroy(); } }
```

## Provenance

Embedded pages: `EndOfDay.html`, `EndOfDay_1.html`
