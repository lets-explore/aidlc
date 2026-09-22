# Acct

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Acct extends java.lang.Object`

This class provides functionality for dealing with OpenLink accounting module

## Constructors

### `Acct`

```java
public Acct()
```

No description documented.

## Methods

### `eventExplode`

```java
public static int eventExplode() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeR`

```java
public static int eventExplodeR() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeP`

```java
public static int eventExplodeP() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroup`

```java
public static int eventExplodeGroup(com.olf.openjvs.Table groups, int event_explode_group_type) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroup`

```java
public static int eventExplodeGroup(com.olf.openjvs.Table groups, int event_explode_group_type, int run_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroup`

```java
public static int eventExplodeGroup(com.olf.openjvs.Table groups, int event_explode_group_type, int run_date, int process_manual_entries) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroup`

```java
public static int eventExplodeGroup(com.olf.openjvs.Table groups, int event_explode_group_type, int run_date, int process_manual_entries, int calculate_balances) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroup`

```java
public static int eventExplodeGroup(com.olf.openjvs.Table groups, int event_explode_group_type, int run_date, int process_manual_entries, int calculate_balances, int update_posting_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByProcessingDate`

```java
public static int eventExplodeGroupByProcessingDate(com.olf.openjvs.Table groups, int batch_mode) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByProcessingDate`

```java
public static int eventExplodeGroupByProcessingDate(com.olf.openjvs.Table groups, int batch_mode, int process_manual_entries) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByProcessingDate`

```java
public static int eventExplodeGroupByProcessingDate(com.olf.openjvs.Table groups, int batch_mode, int process_manual_entries, int calculate_balances) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByProcessingDate`

```java
public static int eventExplodeGroupByProcessingDate(com.olf.openjvs.Table groups, int batch_mode, int process_manual_entries, int calculate_balances, int update_posting_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getSimForDate`

```java
public static com.olf.openjvs.Table getSimForDate(int pfolio, int crntd) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `switchEventCriteria`

```java
public static int switchEventCriteria(int status) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertAcctBalanceHistory`

```java
public static int insertAcctBalanceHistory(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, int subledger_id, int balance_date, double daily_credit, double daily_debit, double base_daily_credit, double base_daily_debit, double balance, double base_balance, double avg_bal_mtd, double avg_bal_ytd, double avg_base_bal_mtd, double avg_base_bal_ytd, int accounting_period, int production_period, int prior_posting_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createPostingParametersUploadTable`

```java
public static com.olf.openjvs.Table createPostingParametersUploadTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `uploadPostingParameters`

```java
public static int uploadPostingParameters(com.olf.openjvs.Table pPostingParamTbl) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertFasHistory`

```java
public static int insertFasHistory(int event_id, int underlying_deal_tracking_num, int hedge_deal_tracking_num, int composer_deal_tracking_num, double raw_amount, int posting_date, int hedge_type, int effectiveness_status, double effectiveness_criteria, int seq_num, int designation_date, int currency) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertFasHistory`

```java
public static int insertFasHistory(int event_id, int underlying_deal_tracking_num, int hedge_deal_tracking_num, int composer_deal_tracking_num, double raw_amount, int posting_date, int hedge_type, int effectiveness_status, double effectiveness_criteria, int seq_num, int designation_date, int currency, double ineff_amount) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `reverseFasHistory`

```java
public static com.olf.openjvs.Table reverseFasHistory(int event_id, int underlying_deal_tracking_num, int hedge_deal_tracking_num, int composer_deal_tracking_num, int posting_date, int hedge_type, int start_seq_num, int end_seq_num, int currency) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updateFasHistoryProcessFlag`

```java
public static int updateFasHistoryProcessFlag(int entry_id, int processed_flag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteFasHistoryEntry`

```java
public static int deleteFasHistoryEntry(int entry_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `modifyFasHistoryEntry`

```java
public static int modifyFasHistoryEntry(int entry_id, double raw_amount, int reversal_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `modifyFasHistoryEntry`

```java
public static int modifyFasHistoryEntry(int entry_id, double raw_amount, int reversal_date, double ineff_amount) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `defineManualEntry`

```java
public static int defineManualEntry(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, double raw_amount, double base_amount, int creation_date, int posting_date, int credit_subledger, int debit_subledger, int user_id, int posted, int deal_tracking_num, int amortization_option, int tran_num, int amort_end_date, double result_factor, int apply_thresh_after_fact, int assoc_entry_id, int man_entry_type, int profile_seq_num, int cash_flow_source, int para_seq_num, int accounting_period, int production_period) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `defineManualEntry`

```java
public static int defineManualEntry(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, double raw_amount, double base_amount, int creation_date, int posting_date, int credit_subledger, int debit_subledger, int user_id, int posted, int deal_tracking_num, int amortization_option, int tran_num, int amort_end_date, double result_factor, int apply_thresh_after_fact, int assoc_entry_id, int man_entry_type, int profile_seq_num, int cash_flow_source, int para_seq_num, int accounting_period, int production_period, int fx_conv_on_posting) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `defineManualEntryR`

```java
public static int defineManualEntryR(com.olf.openjvs.Table acct_manual_entries_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `defineManualEntryR`

```java
public static int defineManualEntryR(com.olf.openjvs.Table acct_manual_entries_table, int fx_conv_on_posting) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `definePostingParameter`

```java
public static int definePostingParameter(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, double raw_amount, double base_amount, int posting_date, int profile_seq_num, int para_seq_num) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `definePostingParameter`

```java
public static int definePostingParameter(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, double raw_amount, double base_amount, int posting_date, int profile_seq_num, int para_seq_num, java.lang.String export_string) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `definePostingParameter`

```java
public static int definePostingParameter(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, double raw_amount, double base_amount, int posting_date, int profile_seq_num, int para_seq_num, java.lang.String export_string, java.lang.String system_name) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `definePostingParameter`

```java
public static int definePostingParameter(int currency, int pfolio, int bunit, int lentity, int ins_type, int external_bunit, int external_lentity, double raw_amount, double base_amount, int posting_date, int profile_seq_num, int para_seq_num, java.lang.String export_string, java.lang.String system_name, java.lang.String system_reference_number) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `postManualEntries`

```java
public static int postManualEntries(int post_flag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `postManualEntriesForDate`

```java
public static int postManualEntriesForDate(int manual_entries_mode, int processing_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `recastBalanceHistory`

```java
public static int recastBalanceHistory(int start_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertPostingParamInfoTypes`

```java
public static int insertPostingParamInfoTypes(java.lang.String label, int data_type, int reqd, java.lang.String default_str, int pick_id, int sec_group_id, int audit) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertPostingParamInfo`

```java
public static int insertPostingParamInfo(int posting_param_id, int type_id, java.lang.String value) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertSubledgerInfoTypes`

```java
public static int insertSubledgerInfoTypes(java.lang.String label, int data_type, int reqd, java.lang.String default_str, int pick_id, int sec_group_id, int audit) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertSubledgerInfo`

```java
public static int insertSubledgerInfo(int subledger_id, int type_id, java.lang.String value) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertProcessGroup`

```java
public static int insertProcessGroup(com.olf.openjvs.Table arg_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `delProcessGroup`

```java
public static int delProcessGroup() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertPPSEntriesTable`

```java
public static int insertPPSEntriesTable(com.olf.openjvs.Table acct_pps_entries_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `insertPPSEntry`

```java
public static int insertPPSEntry(int entry_id, int document_num, int doc_type, int doc_status, int doc_date, double volume, int volume_unit, int general_int, int general_date, java.lang.String general_string, double general_double) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updatePPSSentToGL`

```java
public static int updatePPSSentToGL(int entry_id, int general_int) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updatePPSEntryTable`

```java
public static int updatePPSEntryTable(com.olf.openjvs.Table acct_pps_entries_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByTradeDate`

```java
public static int eventExplodeGroupByTradeDate(com.olf.openjvs.Table groups, int batch_mode) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByTradeDate`

```java
public static int eventExplodeGroupByTradeDate(com.olf.openjvs.Table groups, int batch_mode, int process_manual_entries) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByTradeDate`

```java
public static int eventExplodeGroupByTradeDate(com.olf.openjvs.Table groups, int batch_mode, int process_manual_entries, int calculate_balances) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeGroupByTradeDate`

```java
public static int eventExplodeGroupByTradeDate(com.olf.openjvs.Table groups, int batch_mode, int process_manual_entries, int calculate_balances, int update_posting_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByTradeDate`

```java
public static int eventExplodeByTradeDate() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type, int tran_num) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type, int tran_num, com.olf.openjvs.Table pTranNumList) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type, int tran_num, com.olf.openjvs.Table pTranNumList, int tran_num_qid) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type, int tran_num, com.olf.openjvs.Table pTranNumList, int tran_num_qid, int query_type) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type, int tran_num, com.olf.openjvs.Table pTranNumList, int tran_num_qid, int query_type, com.olf.openjvs.Table groups) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeByQueryResultTranDate`

```java
public static int eventExplodeByQueryResultTranDate(int event_explode_date_type, int tran_num, com.olf.openjvs.Table pTranNumList, int tran_num_qid, int query_type, com.olf.openjvs.Table groups, int event_explode_group_type) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventSetAccountingDate`

```java
public static int eventSetAccountingDate(int event_num, com.olf.openjvs.ODateTime accounting_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventGetAccountingDate`

```java
public static int eventGetAccountingDate(int event_num, com.olf.openjvs.ODateTime accounting_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `tableCreatePaymentTable`

```java
public static com.olf.openjvs.Table tableCreatePaymentTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `tableCreatePaymentReconcileTable`

```java
public static com.olf.openjvs.Table tableCreatePaymentReconcileTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `tableInsertPaymentTable`

```java
public static int tableInsertPaymentTable(com.olf.openjvs.Table pymt_table, com.olf.openjvs.Table reconcile_table, int batch_mode) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `tableInsertPaymentTable`

```java
public static int tableInsertPaymentTable(com.olf.openjvs.Table pymt_table, com.olf.openjvs.Table reconcile_table, int batch_mode, com.olf.openjvs.Table batch_user_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `eventExplodeDateSeqCheck`

```java
public static int eventExplodeDateSeqCheck(int processing_date, com.olf.openjvs.Table selected_date_seq, int select_not) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `moveManEntryStatus`

```java
public static int moveManEntryStatus(int man_entry_id, int new_status) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `forceReverseIncrementalEntry`

```java
public static int forceReverseIncrementalEntry(int entry_id, int entry_type) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `removeOrphanedPPSEntries`

```java
public static int removeOrphanedPPSEntries() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getSystemBaseCurrencyId`

```java
public static int getSystemBaseCurrencyId() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getSystemBaseCurrencyName`

```java
public static java.lang.String getSystemBaseCurrencyName() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getFxRateSetIdByName`

```java
public static int getFxRateSetIdByName(java.lang.String fxrate_set_name) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getFxRateSetNameById`

```java
public static java.lang.String getFxRateSetNameById(int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `authorizeFxRateSetById`

```java
public static int authorizeFxRateSetById(int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `disauthorizeFxRateSetById`

```java
public static int disauthorizeFxRateSetById(int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `newFxRateSetTable`

```java
public static com.olf.openjvs.Table newFxRateSetTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `newFxRateSetCcyTable`

```java
public static com.olf.openjvs.Table newFxRateSetCcyTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFxRateSetTable`

```java
public static int importFxRateSetTable(com.olf.openjvs.Table dat_tbl) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `exportFxRateSetTable`

```java
public static com.olf.openjvs.Table exportFxRateSetTable(int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `newFxRatePairTable`

```java
public static com.olf.openjvs.Table newFxRatePairTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFxRatePairTable`

```java
public static int importFxRatePairTable(com.olf.openjvs.Table dat_tbl) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `exportFxRatePairTable`

```java
public static com.olf.openjvs.Table exportFxRatePairTable(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `exportHistoricFxRateTable`

```java
public static com.olf.openjvs.Table exportHistoricFxRateTable(int quote_date, int fxrate_set_id, int bmo) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `lockFxRates`

```java
public static int lockFxRates(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `unlockFxRates`

```java
public static int unlockFxRates(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `displayFxRateMatrixTable`

```java
public static com.olf.openjvs.Table displayFxRateMatrixTable(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFxRateMemap`

```java
public static int importFxRateMemap(int fxrate_set_id, int pfolio, int ins_type, int internal_bunit, int internal_lentity, int external_bunit, int external_lentity) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `exportFxRateMemapTable`

```java
public static com.olf.openjvs.Table exportFxRateMemapTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `uploadFxRates`

```java
public static int uploadFxRates(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `calculateFxRates`

```java
public static int calculateFxRates(int quote_date, int fxrate_set_id, com.olf.openjvs.Table src_tbl, int from_ccy_col_num, int from_amt_col_num, int to_ccy_col_num, int to_amt_col_num, int overwrite_yn) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `defaultCurrencyPairsTable`

```java
public static com.olf.openjvs.Table defaultCurrencyPairsTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteRule`

```java
public static int deleteRule(int iEventId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

## Source examples

No source example documented.

## Provenance

Embedded pages: `Acct.html`, `Acct_1.html`
