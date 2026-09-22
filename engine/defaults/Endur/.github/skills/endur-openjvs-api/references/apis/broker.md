# Broker

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Broker extends java.lang.Object`

This class provides functionality for dealing with broker fees and related issues

## Constructors

### `Broker`

```java
public Broker()
```

No description documented.

## Methods

### `amendCashTransaction`

```java
public static int amendCashTransaction( Table broker_fees) throws OException
```

When broker fees are processed, a cash transaction is created to pay the broker fees. This function changes the original cash amount that was paid. This function would be called after using the function getMatchedDeals to change the amounts allocated to a broker. This function requires a prior call to the function getMatchedDeals (). Prerequisites: The function getMatchedDeals () should be called in order to provide the deals associated with the cash transaction for which the user wishes to modify the allocated amount to be paid to the broker. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for cash deals. 3. A list of cash deals is displayed. 4. Click on the Process menu. 5. Click on the Amend Cash Transaction menu item. 6. In the window that appears, change the Allocated Amt for the deals that are present. These deals are the deals used to create the cash transaction. 7. Click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table containing the paid deals that is is associated with a cash transaction. These entries were returned by the function getMatchedDeals ().

**Throws**
- OException

**AvsFunction:** BROKER_AmendCashTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This process script amends the amount paid to //the to the broker for a CASH provisional created today. int num_rows, allocated_amt_col, tran_num; double allocated_amt = 0.0; Table broker_fees; tran_num = 22735; // previously set up broker_fees = Table.tableNew("Broker Fees Table"); try { Broker.getMatchedDeals(tran_num, broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_GetMatchedDeals Failure\n"); Util.exitFail(); } allocated_amt_col = broker_fees.getColNum("allocated_amt"); if (Util.NOT_FOUND == allocated_amt_col) { broker_fees.destroy(); Util.exitFail(); } // Now amend the allocated amount in the broker fees table. num_rows = broker_fees.getNumRows(); for (int row = 1; row <= num_rows; row++) { allocated_amt = broker_fees.getDouble(allocated_amt_col, row); broker_fees.setDouble(allocated_amt_col, row, allocated_amt/2.0) ; } try { Broker.amendCashTransaction(broker_fees); } catch (OException oerr) { OConsole.oprint("Broker_AmendCashTransaction() failed."); Util.exitFail(); } broker_fees.destroy(); Util.exitSucceed() ; } }

### `getMatchedDeals`

```java
public static int getMatchedDeals(int tran_num, Table broker_fees) throws OException
```

Given the transaction number of the cash deal that was generated for a payment of fees and commissions, this function returns a table containing the broker fees that had been paid. This function would be used prior to using the function amendCashTransaction () to change the actual amount that was paid. This function must be called prior to calling the function amendCashTransaction (). GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for cash deals. 3. A list of cash deals is displayed. 4. Click on the Process menu. 5. Click on the Amend Cash Transaction menu item. 6. In the window that appears, change the Allocated Amt for the deals that are present. These deals are the deals used to create the cash transaction. 7. Click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - This must be the Tran Num of a cash deal created by processing broker fees for one broker.
- broker_fees - This empty table will be filled in by the function with the broker fees that are associated with the cash deal.

**Throws**
- OException

**AvsFunction:** BROKER_GetMatchedDeals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This process script amends the amount paid to //the to the broker for a CASH provisional created today. int num_rows, allocated_amt_col, tran_num; double allocated_amt = 0.0; Table broker_fees; tran_num = 22735; // previously set up broker_fees = Table.tableNew("Broker Fees Table"); try { Broker.getMatchedDeals(tran_num, broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_GetMatchedDeals Failure\n"); Util.exitFail(); } allocated_amt_col = broker_fees.getColNum("allocated_amt"); if (Util.NOT_FOUND == allocated_amt_col) { broker_fees.destroy(); Util.exitFail(); } // Now amend the allocated amount in the broker fees table. num_rows = broker_fees.getNumRows(); for (int row = 1; row <= num_rows; row++) { allocated_amt = broker_fees.getDouble(allocated_amt_col, row); broker_fees.setDouble(allocated_amt_col, row, allocated_amt/2.0) ; } try { Broker.amendCashTransaction(broker_fees); } catch (OException oerr) { OConsole.oprint("Broker_AmendCashTransaction() failed."); Util.exitFail(); } broker_fees.destroy(); Util.exitSucceed() ; } }

### `getProvisionals`

```java
public static int getProvisionals(int query_id, Table broker_fees) throws OException
```

Given a query id and a table with no columns and no rows, this function fills in the table with the records from the ab_tran_provisional database table corresponding to the transactions associated with the query. This function would be used by someone wishing to process broker deals. This function fills in a table with some deals from the database table, ab_tran_provisional. This function must be called as a required first step in automatically processing broker fees. Prerequisites: run () should be called for an existing saved query, or QUERY_GetQueryIdFromBrowswer called for an adhoc query just before this function is called in order to provide the query id used by this function. GUI: The associated GUI process is clicking on the Broker Fees button in the first tab of the Operations Manager. In the first window that appears select the Query Name for which run will be called. When the query is run a table is displayed, which is the same table as the one filled in by the function getProvisionals (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - This argument is the query_id for either a saved or temporary query containing transaction numbers.
- broker_fees - This empty table will be filled in by the function with the provisional deals that are associated with the query.

**Throws**
- OException

**AvsFunction:** BROKER_GetProvisionals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This processes a broker fees table int query_id; Table broker_fees; broker_fees = Table.tableNew("Broker Fees Table"); query_id = Query.run("Broker Fees Test"); if (query_id > 0) { try { Broker.getProvisionals(query_id, broker_fees); } catch(OException oerr) { OConsole.oprint("BROKER_GetProvisionals() failed.\n"); Util.exitFail(); } try { Broker.processBrokerFees(broker_fees, 0, 0, "0", 0); } catch (OException oerr) { OConsole.oprint("BROKER_ProcessBrokerFees() failed.\n"); Util.exitFail(); } } broker_fees.destroy(); Util.exitSucceed(); } }

### `modifyReservedAmount`

```java
public static int modifyReservedAmount( Table broker_fees) throws OException
```

This function modifies the reserved amounts for Broker Fees for one broker. This function is used when it is desired to change the reserved amounts set aside for the broker when the deals were originally created in the Trading Manager. NOTE: It returns failure if a cash deal or a paid deal exists in the broker_fees table. It also returns failure if the input_date is not today (except if the user has the security privilege, OPS_MGR_FEE_COM_IGNORE_INPUT_DATE, to ignore it). By subsequently calling the function processBrokerFees () for these deals, the broker can be paid the modified reserved amount. Prerequisites: The function getProvisionals () should be called in order to provide the deals for which the user wishes to modify the reserved amount. Security: Security privilege, OPS_MGR_FEE_COM_IGNORE_INPUT_DATE, is required if it is desired to modify the reserved amount for deals whose input date is not today (i.e. the day we are running this function, modifyReservedAmount ()). GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for deals. 3. A list of broker fees is displayed. 4. Select deal(s) whose reserved amount is to be modified. 5. Click on the Process menu. 6. Click on the Modify Reserved Amount menu item. 7. In the window that appears, change the reserved amount for each individual deal. 8. Click on the Process menu. 9. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table of broker fees that was returned by the function getProvisionals () with the reserved amounts (reserved_amt column) modified as desired. NOTE1. This function handles modifying the reserved amount for one broker only. If the broker fees table contains more than one broker, the function call will fail. NOTE2. The user cannot modify reserved amounts for deals whose input date is not today, unless they have the security privilege OPS_MGR_FEE_COM_IGNORE_INPUT_DATE.

**Throws**
- OException

**AvsFunction:** BROKER_ModifyReservedAmount

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This process script modifies and saves reserved amounts. int query_id, num_rows, reserved_amt_col; double reserved_amt; Table broker_fees; broker_fees = Table.tableNew("Broker Fees Table") ; query_id = Query.run("Broker Fees Test"); if (query_id > 0) { try { Broker.getProvisionals(query_id, broker_fees); } catch (OException oerr) { OConsole.oprint ("Broker.getProvisionals() failed.\n"); Util.exitFail(); } reserved_amt_col = broker_fees.getColNum("reserved_amt"); if (Util.NOT_FOUND == reserved_amt_col) { broker_fees.destroy(); Util.exitFail(); } // Now modify the reserved amount in the broker fees table. num_rows = broker_fees.getNumRows(); for (int row = 1; row <= num_rows; row++) { reserved_amt = broker_fees.getDouble(reserved_amt_col, row); broker_fees.setDouble(reserved_amt_col, row, reserved_amt / 2.0); } try { Broker.modifyReservedAmount(broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_ModifyReservedAmount() failed.\n"); Util.exitFail(); } } broker_fees.destroy(); } }

### `processBrokerFees`

```java
public static int processBrokerFees( Table broker_fees) throws OException
```

This function processes fees and commissions for the selected deals in the broker fees table. It will create a Cash Transaction based on the original reserved amount unless the caller of this function changes the actual amount. The ability to override the due date, default currency, and FX rate also exists. This function automatically processes broker fees, creating one cash transaction for each individual broker listed in the broker_fees table. The user should first call the function getProvisionals () in order to obtain the broker fees it wishes to process. However the user should not modify this table. If the user wishes to modify the reserved amounts in that table they should first call the function modifyReservedAmount (). Prerequisites: The function getProvisionals () should be called in order to provide this function with a list of broker fees to process. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for deals. 3. A list of broker fees is displayed. 4. Select deal(s) to process. 5. Click on the Process menu. 6. Click on the Create Cash Transaction menu item. 7. In the window that appears click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table of broker fees that was returned by the function getProvisionals (), and should not be modified by the user. NOTE1: The function will not process the deals if more than one reserved currency is present, and if such is the case will return failure.

**Returns:** This method returns OLF_RETURN_SUCCEED on success The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ProcessBrokerFees

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This processes a broker fees table int query_id; Table broker_fees; broker_fees = Table.tableNew("Broker Fees Table"); query_id = Query.run("Broker Fees Test"); if (query_id > 0) { try { Broker.getProvisionals(query_id, broker_fees); } catch(OException oerr) { OConsole.oprint("BROKER_GetProvisionals() failed.\n"); Util.exitFail(); } try { Broker.processBrokerFees(broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_ProcessBrokerFees() failed.\n"); Util.exitFail(); } } broker_fees.destroy(); Util.exitSucceed(); } }

### `processBrokerFees`

```java
public static int processBrokerFees( Table broker_fees, double actual_amount) throws OException
```

This function processes fees and commissions for the selected deals in the broker fees table. It will create a Cash Transaction based on the original reserved amount unless the caller of this function changes the actual amount. The ability to override the due date, default currency, and FX rate also exists. This function automatically processes broker fees, creating one cash transaction for each individual broker listed in the broker_fees table. The user should first call the function getProvisionals () in order to obtain the broker fees it wishes to process. However the user should not modify this table. If the user wishes to modify the reserved amounts in that table they should first call the function modifyReservedAmount (). Prerequisites: The function getProvisionals () should be called in order to provide this function with a list of broker fees to process. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for deals. 3. A list of broker fees is displayed. 4. Select deal(s) to process. 5. Click on the Process menu. 6. Click on the Create Cash Transaction menu item. 7. In the window that appears click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table of broker fees that was returned by the function getProvisionals (), and should not be modified by the user. NOTE1: The function will not process the deals if more than one reserved currency is present, and if such is the case will return failure.
- actual_amount - By default, the atual amount that is paid to the broker is equal to the reserved amount. However, the caller can change the actual amount that is paid to the broker.

**Returns:** This method returns OLF_RETURN_SUCCEED on success The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ProcessBrokerFees

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; int query_id, brokerId, currency, x, numRows; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; Broker.processBrokerFees(broker_fees, newAmount); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }

### `processBrokerFees`

```java
public static int processBrokerFees( Table broker_fees, double actual_amount, int due_date) throws OException
```

This function processes fees and commissions for the selected deals in the broker fees table. It will create a Cash Transaction based on the original reserved amount unless the caller of this function changes the actual amount. The ability to override the due date, default currency, and FX rate also exists. This function automatically processes broker fees, creating one cash transaction for each individual broker listed in the broker_fees table. The user should first call the function getProvisionals () in order to obtain the broker fees it wishes to process. However the user should not modify this table. If the user wishes to modify the reserved amounts in that table they should first call the function modifyReservedAmount (). Prerequisites: The function getProvisionals () should be called in order to provide this function with a list of broker fees to process. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for deals. 3. A list of broker fees is displayed. 4. Select deal(s) to process. 5. Click on the Process menu. 6. Click on the Create Cash Transaction menu item. 7. In the window that appears click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table of broker fees that was returned by the function getProvisionals (), and should not be modified by the user. NOTE1: The function will not process the deals if more than one reserved currency is present, and if such is the case will return failure.
- actual_amount - By default, the atual amount that is paid to the broker is equal to the reserved amount. However, the caller can change the actual amount that is paid to the broker.
- due_date - By default, the due date is today's date, but the caller can optionally change this date.

**Returns:** This method returns OLF_RETURN_SUCCEED on success The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ProcessBrokerFees

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; int query_id, brokerId, currency, x, numRows, pymtDate; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); // The fees are due 3 days from the day of processing pymtDate = OCalendar.parseString("3d"); try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; Broker.processBrokerFees(broker_fees, newAmount, pymtDate); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }

### `processBrokerFees`

```java
public static int processBrokerFees( Table broker_fees, double actual_amount, int due_date, java.lang.String currency) throws OException
```

This function processes fees and commissions for the selected deals in the broker fees table. It will create a Cash Transaction based on the original reserved amount unless the caller of this function changes the actual amount. The ability to override the due date, default currency, and FX rate also exists. This function automatically processes broker fees, creating one cash transaction for each individual broker listed in the broker_fees table. The user should first call the function getProvisionals () in order to obtain the broker fees it wishes to process. However the user should not modify this table. If the user wishes to modify the reserved amounts in that table they should first call the function modifyReservedAmount (). Prerequisites: The function getProvisionals () should be called in order to provide this function with a list of broker fees to process. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for deals. 3. A list of broker fees is displayed. 4. Select deal(s) to process. 5. Click on the Process menu. 6. Click on the Create Cash Transaction menu item. 7. In the window that appears click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table of broker fees that was returned by the function getProvisionals (), and should not be modified by the user. NOTE1: The function will not process the deals if more than one reserved currency is present, and if such is the case will return failure.
- actual_amount - By default, the atual amount that is paid to the broker is equal to the reserved amount. However, the caller can change the actual amount that is paid to the broker.
- due_date - By default, the due date is today's date, but the caller can optionally change this date.
- currency - By default, the currency specified for the broker is used. But the caller can change the currency for the cash transaction.

**Returns:** This method returns OLF_RETURN_SUCCEED on success The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ProcessBrokerFees

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr, newccy; int query_id, brokerId, currency, x, numRows, pymtDate; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "DEM"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); // The fees are due 3 days from the day of processing and they should be paid in USD // instead of DEM pymtDate = OCalendar.parseString("3d"); newccy = "USD"; try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; Broker.processBrokerFees(broker_fees, newAmount, pymtDate, newccy); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }

### `processBrokerFees`

```java
public static int processBrokerFees( Table broker_fees, double actual_amount, int due_date, java.lang.String currency, double fx_rate) throws OException
```

This function processes fees and commissions for the selected deals in the broker fees table. It will create a Cash Transaction based on the original reserved amount unless the caller of this function changes the actual amount. The ability to override the due date, default currency, and FX rate also exists. This function automatically processes broker fees, creating one cash transaction for each individual broker listed in the broker_fees table. The user should first call the function getProvisionals () in order to obtain the broker fees it wishes to process. However the user should not modify this table. If the user wishes to modify the reserved amounts in that table they should first call the function modifyReservedAmount (). Prerequisites: The function getProvisionals () should be called in order to provide this function with a list of broker fees to process. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for deals. 3. A list of broker fees is displayed. 4. Select deal(s) to process. 5. Click on the Process menu. 6. Click on the Create Cash Transaction menu item. 7. In the window that appears click on the Process menu. 8. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- broker_fees - This is the table of broker fees that was returned by the function getProvisionals (), and should not be modified by the user. NOTE1: The function will not process the deals if more than one reserved currency is present, and if such is the case will return failure.
- actual_amount - By default, the atual amount that is paid to the broker is equal to the reserved amount. However, the caller can change the actual amount that is paid to the broker.
- due_date - By default, the due date is today's date, but the caller can optionally change this date.
- currency - By default, the currency specified for the broker is used. But the caller can change the currency for the cash transaction.
- fx_rate - By default, the FX rate for the currency will be optained. But the caller can change the FX rate, if desired.

**Returns:** This method returns OLF_RETURN_SUCCEED on success The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ProcessBrokerFees

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr, newccy; int query_id, brokerId, currency, x, numRows, pymtDate; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount, fxRate = 0.0; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "DEM"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); // The fees are due 3 days from the day of processing and they should be paid in USD // instead of DEM pymtDate = OCalendar.parseString("3d"); newccy = "USD"; try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { fxRate = fxRate + broker_fees.getDouble("fx_rate", x); currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; fxRate = fxRate/numRows; Broker.processBrokerFees(broker_fees, newAmount, pymtDate, newccy, fxRate); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }

### `undoCashTransaction`

```java
public static int undoCashTransaction(int tran_num) throws OException
```

When broker fees are processed, a cash transaction is created to pay the broker fees. This function reverses a cash transaction, effectively cancelling the payment of a broker fee. This function would be called after a valid cash transaction has been created by processing broker fees. This function can only undo a valid paid cash transaction created by processing broker fees. It will not undo an amended or cancelled cash deal. Context: This function works in any context. Security: The security privilege, OPS_MGR_UNDO_ALLOCATED, is required to run this function. GUI: The associated GUI process is: 1. Click on the Broker Fees button in the first tab of the Operations Manager to open the Broker Fees screen. 2. Query for cash deals. 3. A list of cash deals is displayed. 4. Select a Valid cash deal. 5. Click on the Process menu. 6. Click on the Undo Cash Transaction menu item. 7. In the window that appears, all the deals that were processed to create the cash deal are present. This window is read only. 8. Click on the Process menu. 9. Click on the Process menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - This is the transaction number of a valid cash deal that has been created by processing broker fees.

**Returns:** This method returns OLF_RETURN_SUCCEED on success This method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_UndoCashTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This script cancels the amount paid to the to a broker //for a CASH provisional created today, and restores the deals which were //processed to create the CASH provisional to their original state. int tran_num; tran_num = 28070; // previously set up try { Broker.undoCashTransaction(tran_num); } catch (OException oerr) { OConsole.oprint("Broker_UndoCashTransaction() failed.\n"); Util.exitFail(); } OConsole.oprint("BROKER_UndoCashTransaction() succeeded.\n"); Util.exitSucceed(); } }

### `getTranProvisional`

```java
public static Table getTranProvisional(int tran_num) throws OException
```

This method returns a table with the records from the ab_tran_provisional database table corresponding to the transaction number given as the first argument. This function would be used by someone wishing to process broker deals. This function must be called as a required first step in automatically processing broker fees. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The transaction number of the trade the user wants to retrieve the provisional broker fees.

**Returns:** A table object with the the provisional fees for the specifed transaction number.

**Throws**
- OException

**AvsFunction:** BROKER_GetTranProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table brokerFees=null; int tranNum; // The transaction number of a trade to process the provisional fees for tranNum = 23147; try { brokerFees = Broker.getTranProvisional(tranNum); brokerFees.addCol("tran_num", COL_TYPE_ENUM.COL_INT); brokerFees.setColValInt("tran_num", tranNum); Broker.processBrokerFees(brokerFees); } catch (OException e) { if (brokerFees != null) brokerFees.destroy(); throw new OException("Failed to process fees for transction number " + tranNum + "\n" + e.getMessage()); } brokerFees.destroy(); return; } }

### `selectBroker`

```java
public static int selectBroker(int tran_num, PROVISIONAL_TYPE applies_to, int broker_id) throws OException
```

This method changes the broker on the broker fees for a transaction for the specified broker type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The transaction number of the transaction containing the broker fees to change.
- applies_to - The broker type of the fees to change. The PROVISIONAL_TYPE enum contains the valid list of types.
- broker_id - The unique id of the new broker for the broker fees

**Returns:** This method returns OLF_RETURN_SUCCEED on succes The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_SelectBroker

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; Table feeTransactions, tranList; int x, oldBrokerId, newBrokerId, numRows, tranNum; oldBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); newBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); try { // We want to find all non-paid broker fees for the OTC broker ZZNY-BU and // change the broker to EXCO OTC BROKER-BU feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + oldBrokerId + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt() + " and applies_to = " + PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } tranList = Table.tableNew(); tranList.select(feeTransactions, "DISTINCT, tran_num", "tran_num GT 0"); numRows = tranList.getNumRows(); for(x=1;x<=numRows;x++) { tranNum = tranList.getInt("tran_num", x); Broker.selectBroker(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, newBrokerId); } } catch(OException e) { throw new OException(e.getMessage()); } feeTransactions.destroy(); tranList.destroy(); return; } }

### `selectFeeDefinition`

```java
public static int selectFeeDefinition(int tran_num, PROVISIONAL_TYPE applies_to, int broker_id, int fee_defn_id) throws OException
```

This method is used to set or update the fee defintion used to calculate a broker fee. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The transaction number of the transaction containing the broker fees to change.
- applies_to - The broker type of the fees to change. The PROVISIONAL_TYPE enum contains the valid list of types.
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_defn_id - The unique id of the new broker fee type to use for calculating the broker fee

**Returns:** The method returns OLF_RETURN_SUCCEED on success. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_SelectFeeDefinition

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Table provisional, brokerFeeType=null; String sqlStr; tranNum = 27414; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } // look up the fee definition id for My Provisional brokerFeeType = Table.tableNew(); sqlStr = "select id_number from prov_type where name = 'My Provisional'"; DBaseTable.execISql(brokerFeeType, sqlStr); if (brokerFeeType.getNumRows() != 1) throw new OException("Error: Invalid/Missing Broker Fee Type"); feeDefnId = brokerFeeType.getInt("id_number", 1); // Update all of the unpaid fees for the transaction to use a new fee definition for(x=1;x<=numRows;x++) { appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.selectFeeDefinition(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); brokerFeeType.destroy(); throw new OException (e.getMessage()); } brokerFeeType.destroy(); provisional.destroy(); return; } }

### `setProvisional`

```java
public static int setProvisional(int tran_num, PROVISIONAL_TYPE applies_to, double broker_fee) throws OException
```

This method updates a broker fee on a transaction; MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The tran num of the transaction containing the fee to update.
- applies_to - The provisional type of the fee to be set. See prov_type_enumerations for valid values.
- broker_fee - The new amount of the broker fee.

**Returns:** This method returns OLF_RETURN_SUCCEED on success This method throws and OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_SetProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); Broker.setProvisional(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), fee); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }

### `setProvisional`

```java
public static int setProvisional(int tran_num, PROVISIONAL_TYPE applies_to, double broker_fee, int broker_id) throws OException
```

This method updates a broker fee on a transaction. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The tran num of the transaction containing the fee to update.
- applies_to - The provisional type of the fee to be set. See prov_type_enumerations for valid values.
- broker_fee - The new amount of the broker fee.
- broker_id - The unique id of the broker fee to change.

**Returns:** This method returns OLF_RETURN_SUCCEED on success This method throws and OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_SetProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.setProvisional(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), fee, brokerId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }

### `setProvisional`

```java
public static int setProvisional(int tran_num, PROVISIONAL_TYPE applies_to, double broker_fee, int broker_id, int fee_type) throws OException
```

This method updates a broker fee for a transaction. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The tran num of the transaction containing the fee to update.
- applies_to - The provisional type of the fee to be set. See prov_type_enumerations for valid values.
- broker_fee - The new amount for the broker fee
- broker_id - The unique id of the broker
- fee_type - The unique id of the fee being added. The prov_type table contains the list of available choices.

**Returns:** This method returns OLF_RETURN_SUCEED on success This method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_SetProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select prov_type, broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); feeDefnId = provisional.getInt("prov_type", x); Broker.setProvisional(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), fee, brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }

### `modifyProvisionalRate`

```java
public static int modifyProvisionalRate(int tran_num, PROVISIONAL_TYPE applies_to, int broker_id, int fee_type, double fee_rate) throws OException
```

This method modifies the broker rate for the specified broker fee. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The transaction number containing the fee having the rate to modify
- applies_to - The provisional type that the fee applies to. This is the value in the Applies To column of the Broker Commissions section of the Counterparty
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_type - The type of broker fee. This is the value in the Fee Type column of the Broker Commisions section of Counterparty Screen and the prov_type column in ab_tran_provisional
- fee_rate - The new rate for the broker fee

**Returns:** This method returns OLF_RETURN_SUCCEED on succes The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ModifyProvisionalRate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }

### `modifyProvisionalCurrency`

```java
public static int modifyProvisionalCurrency(int tran_num, PROVISIONAL_TYPE applies_to, int broker_id, int fee_type, int currency) throws OException
```

This method is used to change the currency of a provisional broker fee. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The transaction number of the trade that contains the fee to alter.
- applies_to - The provisional type that the fee applies to. This is the value in the Applies To column of the Broker Commissions section of the Counterparty
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_type - The type of broker fee. This is the value in the Fee Type column of the Broker Commisions section of Counterparty Screen and the prov_type column in ab_tran_provisional
- currency - The new currency for the broker fee.

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess The methods throws an OException if it fails.

**Throws**
- OException

**AvsFunction:** BROKER_ModifyProvisionalCurrency

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }

### `modifyProvisionalUnit`

```java
public static int modifyProvisionalUnit(int tran_num, PROVISIONAL_TYPE applies_to, int broker_id, int fee_type, int prov_unit) throws OException
```

This method modifies the fee units for the specified broker fee. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The transaction number containing the fee having the unit to modify
- applies_to - The provisional type that the fee applies to. This is the value in the Applies To column of the Broker Commissions section of the Counterparty
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_type - The type of broker fee. This is the value in the Fee Type column of the Broker Commisions section of Counterparty Screen and the prov_type column in ab_tran_provisional
- prov_unit - The new unit for the fee. The PROV_UNIT_TABLE reference table has the complete list of units.

**Returns:** This method returns OLF_RETURN_SUCCEED on succes The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** BROKER_ModifyProvisionalUnit

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }

### `selectBroker`

```java
public static int selectBroker(int tran_num, int applies_to, int broker_id) throws OException
```

This method changes the broker on the broker fees for a transaction for the specified broker type. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The transaction number of the transaction containing the broker fees to change.
- applies_to - The broker type of the fees to change. The PROVISIONAL_TYPE enum contains the valid list of types.
- broker_id - The unique id of the new broker for the broker fees

**Returns:** This method returns OLF_RETURN_SUCCEED on succes The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** OTK_BROKER_SelectBroker

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; Table feeTransactions, tranList; int x, oldBrokerId, newBrokerId, numRows, tranNum; oldBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); newBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); try { // We want to find all non-paid broker fees for the OTC broker ZZNY-BU and // change the broker to EXCO OTC BROKER-BU feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + oldBrokerId + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt() + " and applies_to = " + PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } tranList = Table.tableNew(); tranList.select(feeTransactions, "DISTINCT, tran_num", "tran_num GT 0"); numRows = tranList.getNumRows(); for(x=1;x<=numRows;x++) { tranNum = tranList.getInt("tran_num", x); Broker.selectBroker(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), newBrokerId); } } catch(OException e) { throw new OException(e.getMessage()); } feeTransactions.destroy(); tranList.destroy(); return; } }

### `selectFeeDefinition`

```java
public static int selectFeeDefinition(int tran_num, int applies_to, int broker_id, int fee_defn_id) throws OException
```

This method is used to set or update the fee defintion used to calculate a broker fee. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The transaction number of the transaction containing the broker fees to change.
- applies_to - The broker type of the fees to change. The PROVISIONAL_TYPE enum contains the valid list of types.
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_defn_id - The unique id of the new broker fee type to use for calculating the broker fee

**Returns:** The method returns OLF_RETURN_SUCCEED on success. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** OTK_BROKER_SelectFeeDefinition

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Table provisional, brokerFeeType=null; String sqlStr; tranNum = 27414; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } // look up the fee definition id for My Provisional brokerFeeType = Table.tableNew(); sqlStr = "select id_number from prov_type where name = 'My Provisional'"; DBaseTable.execISql(brokerFeeType, sqlStr); if (brokerFeeType.getNumRows() != 1) throw new OException("Error: Invalid/Missing Broker Fee Type"); feeDefnId = brokerFeeType.getInt("id_number", 1); // Update all of the unpaid fees for the transaction to use a new fee definition for(x=1;x<=numRows;x++) { appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.selectFeeDefinition(tranNum, appliesTo, brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); brokerFeeType.destroy(); throw new OException (e.getMessage()); } brokerFeeType.destroy(); provisional.destroy(); return; } }

### `setProvisional`

```java
public static int setProvisional(int tran_num, int applies_to, double broker_fee) throws OException
```

This method updates a broker fee on a transaction; MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The tran num of the transaction containing the fee to update.
- applies_to - The provisional type of the fee to be set. See prov_type DB Table for valid values.
- broker_fee - The new amount of the broker fee.

**Returns:** This method returns OLF_RETURN_SUCCEED on success This method throws and OException on failure.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_BROKER_SetProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); Broker.setProvisional(tranNum, appliesTo, fee); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }

### `setProvisional`

```java
public static int setProvisional(int tran_num, int applies_to, double broker_fee, int broker_id) throws OException
```

This method updates a broker fee on a transaction; MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The tran num of the transaction containing the fee to update.
- applies_to - The provisional type of the fee to be set. See prov_type DB Table for valid values.
- broker_fee - The new amount of the broker fee.
- broker_id - The unique id of the broker fee to change.

**Returns:** This method returns OLF_RETURN_SUCCEED on success This method throws and OException on failure.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_BROKER_SetProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.setProvisional(tranNum, appliesTo, fee, brokerId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }

### `setProvisional`

```java
public static int setProvisional(int tran_num, int applies_to, double broker_fee, int broker_id, int fee_type) throws OException
```

This method updates a broker fee for a transaction. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The tran num of the transaction containing the fee to update.
- applies_to - The provisional type of the fee to be set. See prov_type DB Table for valid values.
- broker_fee - The new amount for the broker fee
- broker_id - The unique id of the broker
- fee_type - The unique id of the fee being updated. The prov_type table contains the list of available choices.

**Returns:** This method returns OLF_RETURN_SUCEED on success This method throws an OException on failure.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_BROKER_SetProvisional

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select prov_type, broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); feeDefnId = provisional.getInt("prov_type", x); Broker.setProvisional(tranNum, appliesTo, fee, brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }

### `modifyProvisionalRate`

```java
public static int modifyProvisionalRate(int tran_num, int applies_to, int broker_id, int fee_type, double fee_rate) throws OException
```

This method modifies the broker rate for the specified broker fee. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The transaction number containing the fee having the rate to modify
- applies_to - The provisional type that the fee applies to. This is the value in the Applies To column of the Broker Commissions section of the Counterparty
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_type - The type of broker fee. This is the value in the Fee Type column of the Broker Commisions section of Counterparty Screen and the prov_type column in ab_tran_provisional
- fee_rate - The new rate for the broker fee

**Returns:** This method returns OLF_RETURN_SUCCEED on succes The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** OTK_BROKER_ModifyProvisionalRate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }

### `modifyProvisionalCurrency`

```java
public static int modifyProvisionalCurrency(int tran_num, int applies_to, int broker_id, int fee_type, int currency) throws OException
```

This method is used to change the currency of a provisional broker fee. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The transaction number of the trade that contains the fee to alter.
- applies_to - The provisional type that the fee applies to. This is the value in the Applies To column of the Broker Commissions section of the Counterparty
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_type - The type of broker fee. This is the value in the Fee Type column of the Broker Commisions section of Counterparty Screen and the prov_type column in ab_tran_provisional
- currency - The new currency for the broker fee.

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess The methods throws an OException if it fails.

**Throws**
- OException

**AvsFunction:** OTK_BROKER_ModifyProvisionalCurrency

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }

### `modifyProvisionalUnit`

```java
public static int modifyProvisionalUnit(int tran_num, int applies_to, int broker_id, int fee_type, int prov_unit) throws OException
```

This method modifies the fee units for the specified broker fee. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The transaction number containing the fee having the unit to modify
- applies_to - The provisional type that the fee applies to. This is the value in the Applies To column of the Broker Commissions section of the Counterparty
- broker_id - The unique id of the broker the fee is paid to/received from
- fee_type - The type of broker fee. This is the value in the Fee Type column of the Broker Commisions section of Counterparty Screen and the prov_type column in ab_tran_provisional
- prov_unit - The new unit for the fee. The PROV_UNIT_TABLE reference table has the complete list of units.

**Returns:** This method returns OLF_RETURN_SUCCEED on succes The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** OTK_BROKER_ModifyProvisionalUnit

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This process script amends the amount paid to //the to the broker for a CASH provisional created today. int num_rows, allocated_amt_col, tran_num; double allocated_amt = 0.0; Table broker_fees; tran_num = 22735; // previously set up broker_fees = Table.tableNew("Broker Fees Table"); try { Broker.getMatchedDeals(tran_num, broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_GetMatchedDeals Failure\n"); Util.exitFail(); } allocated_amt_col = broker_fees.getColNum("allocated_amt"); if (Util.NOT_FOUND == allocated_amt_col) { broker_fees.destroy(); Util.exitFail(); } // Now amend the allocated amount in the broker fees table. num_rows = broker_fees.getNumRows(); for (int row = 1; row <= num_rows; row++) { allocated_amt = broker_fees.getDouble(allocated_amt_col, row); broker_fees.setDouble(allocated_amt_col, row, allocated_amt/2.0) ; } try { Broker.amendCashTransaction(broker_fees); } catch (OException oerr) { OConsole.oprint("Broker_AmendCashTransaction() failed."); Util.exitFail(); } broker_fees.destroy(); Util.exitSucceed() ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This processes a broker fees table int query_id; Table broker_fees; broker_fees = Table.tableNew("Broker Fees Table"); query_id = Query.run("Broker Fees Test"); if (query_id > 0) { try { Broker.getProvisionals(query_id, broker_fees); } catch(OException oerr) { OConsole.oprint("BROKER_GetProvisionals() failed.\n"); Util.exitFail(); } try { Broker.processBrokerFees(broker_fees, 0, 0, "0", 0); } catch (OException oerr) { OConsole.oprint("BROKER_ProcessBrokerFees() failed.\n"); Util.exitFail(); } } broker_fees.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This process script modifies and saves reserved amounts. int query_id, num_rows, reserved_amt_col; double reserved_amt; Table broker_fees; broker_fees = Table.tableNew("Broker Fees Table") ; query_id = Query.run("Broker Fees Test"); if (query_id > 0) { try { Broker.getProvisionals(query_id, broker_fees); } catch (OException oerr) { OConsole.oprint ("Broker.getProvisionals() failed.\n"); Util.exitFail(); } reserved_amt_col = broker_fees.getColNum("reserved_amt"); if (Util.NOT_FOUND == reserved_amt_col) { broker_fees.destroy(); Util.exitFail(); } // Now modify the reserved amount in the broker fees table. num_rows = broker_fees.getNumRows(); for (int row = 1; row <= num_rows; row++) { reserved_amt = broker_fees.getDouble(reserved_amt_col, row); broker_fees.setDouble(reserved_amt_col, row, reserved_amt / 2.0); } try { Broker.modifyReservedAmount(broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_ModifyReservedAmount() failed.\n"); Util.exitFail(); } } broker_fees.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This processes a broker fees table int query_id; Table broker_fees; broker_fees = Table.tableNew("Broker Fees Table"); query_id = Query.run("Broker Fees Test"); if (query_id > 0) { try { Broker.getProvisionals(query_id, broker_fees); } catch(OException oerr) { OConsole.oprint("BROKER_GetProvisionals() failed.\n"); Util.exitFail(); } try { Broker.processBrokerFees(broker_fees); } catch (OException oerr) { OConsole.oprint("BROKER_ProcessBrokerFees() failed.\n"); Util.exitFail(); } } broker_fees.destroy(); Util.exitSucceed(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; int query_id, brokerId, currency, x, numRows; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; Broker.processBrokerFees(broker_fees, newAmount); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; int query_id, brokerId, currency, x, numRows, pymtDate; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); // The fees are due 3 days from the day of processing pymtDate = OCalendar.parseString("3d"); try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; Broker.processBrokerFees(broker_fees, newAmount, pymtDate); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr, newccy; int query_id, brokerId, currency, x, numRows, pymtDate; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "DEM"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); // The fees are due 3 days from the day of processing and they should be paid in USD // instead of DEM pymtDate = OCalendar.parseString("3d"); newccy = "USD"; try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; Broker.processBrokerFees(broker_fees, newAmount, pymtDate, newccy); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr, newccy; int query_id, brokerId, currency, x, numRows, pymtDate; Table broker_fees, feeTransactions; Double newAmount = 0.0, currAmount, fxRate = 0.0; currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "DEM"); brokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); // The fees are due 3 days from the day of processing and they should be paid in USD // instead of DEM pymtDate = OCalendar.parseString("3d"); newccy = "USD"; try { feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + brokerId + " and currency = " + currency + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } query_id = Query.tableQueryInsert(feeTransactions, "tran_num"); broker_fees = Table.tableNew(); Broker.getProvisionals(query_id, broker_fees); numRows = broker_fees.getNumRows(); if (numRows <= 0) { broker_fees.destroy(); feeTransactions.destroy(); return; } for(x=1;x<=numRows;x++) { fxRate = fxRate + broker_fees.getDouble("fx_rate", x); currAmount = broker_fees.getDouble("allocated_amt", x); if (currAmount != 0.0) newAmount = newAmount + currAmount; else newAmount = newAmount + broker_fees.getDouble("reserved_amt", x); } newAmount = newAmount/numRows; fxRate = fxRate/numRows; Broker.processBrokerFees(broker_fees, newAmount, pymtDate, newccy, fxRate); } catch(OException e) { throw new OException(e.getMessage()); } broker_fees.destroy(); feeTransactions.destroy(); Query.clear(query_id); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Script Description: This script cancels the amount paid to the to a broker //for a CASH provisional created today, and restores the deals which were //processed to create the CASH provisional to their original state. int tran_num; tran_num = 28070; // previously set up try { Broker.undoCashTransaction(tran_num); } catch (OException oerr) { OConsole.oprint("Broker_UndoCashTransaction() failed.\n"); Util.exitFail(); } OConsole.oprint("BROKER_UndoCashTransaction() succeeded.\n"); Util.exitSucceed(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table brokerFees=null; int tranNum; // The transaction number of a trade to process the provisional fees for tranNum = 23147; try { brokerFees = Broker.getTranProvisional(tranNum); brokerFees.addCol("tran_num", COL_TYPE_ENUM.COL_INT); brokerFees.setColValInt("tran_num", tranNum); Broker.processBrokerFees(brokerFees); } catch (OException e) { if (brokerFees != null) brokerFees.destroy(); throw new OException("Failed to process fees for transction number " + tranNum + "\n" + e.getMessage()); } brokerFees.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; Table feeTransactions, tranList; int x, oldBrokerId, newBrokerId, numRows, tranNum; oldBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); newBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); try { // We want to find all non-paid broker fees for the OTC broker ZZNY-BU and // change the broker to EXCO OTC BROKER-BU feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + oldBrokerId + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt() + " and applies_to = " + PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } tranList = Table.tableNew(); tranList.select(feeTransactions, "DISTINCT, tran_num", "tran_num GT 0"); numRows = tranList.getNumRows(); for(x=1;x<=numRows;x++) { tranNum = tranList.getInt("tran_num", x); Broker.selectBroker(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, newBrokerId); } } catch(OException e) { throw new OException(e.getMessage()); } feeTransactions.destroy(); tranList.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Table provisional, brokerFeeType=null; String sqlStr; tranNum = 27414; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } // look up the fee definition id for My Provisional brokerFeeType = Table.tableNew(); sqlStr = "select id_number from prov_type where name = 'My Provisional'"; DBaseTable.execISql(brokerFeeType, sqlStr); if (brokerFeeType.getNumRows() != 1) throw new OException("Error: Invalid/Missing Broker Fee Type"); feeDefnId = brokerFeeType.getInt("id_number", 1); // Update all of the unpaid fees for the transaction to use a new fee definition for(x=1;x<=numRows;x++) { appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.selectFeeDefinition(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); brokerFeeType.destroy(); throw new OException (e.getMessage()); } brokerFeeType.destroy(); provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); Broker.setProvisional(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), fee); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.setProvisional(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), fee, brokerId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select prov_type, broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); feeDefnId = provisional.getInt("prov_type", x); Broker.setProvisional(tranNum, PROVISIONAL_TYPE.fromInt(appliesTo), fee, brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String sqlStr; Table feeTransactions, tranList; int x, oldBrokerId, newBrokerId, numRows, tranNum; oldBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "ZZNY-BU"); newBrokerId = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"); try { // We want to find all non-paid broker fees for the OTC broker ZZNY-BU and // change the broker to EXCO OTC BROKER-BU feeTransactions = Table.tableNew(); sqlStr = "select tran_num from ab_tran_provisional where broker_id = " + oldBrokerId + " and prov_status != " + PROV_STATUS.PAID_PROV_STATUS.toInt() + " and applies_to = " + PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(); DBaseTable.execISql(feeTransactions, sqlStr); if (feeTransactions.getNumRows() <= 0) { feeTransactions.destroy(); return; } tranList = Table.tableNew(); tranList.select(feeTransactions, "DISTINCT, tran_num", "tran_num GT 0"); numRows = tranList.getNumRows(); for(x=1;x<=numRows;x++) { tranNum = tranList.getInt("tran_num", x); Broker.selectBroker(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), newBrokerId); } } catch(OException e) { throw new OException(e.getMessage()); } feeTransactions.destroy(); tranList.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Table provisional, brokerFeeType=null; String sqlStr; tranNum = 27414; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } // look up the fee definition id for My Provisional brokerFeeType = Table.tableNew(); sqlStr = "select id_number from prov_type where name = 'My Provisional'"; DBaseTable.execISql(brokerFeeType, sqlStr); if (brokerFeeType.getNumRows() != 1) throw new OException("Error: Invalid/Missing Broker Fee Type"); feeDefnId = brokerFeeType.getInt("id_number", 1); // Update all of the unpaid fees for the transaction to use a new fee definition for(x=1;x<=numRows;x++) { appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.selectFeeDefinition(tranNum, appliesTo, brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); brokerFeeType.destroy(); throw new OException (e.getMessage()); } brokerFeeType.destroy(); provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); Broker.setProvisional(tranNum, appliesTo, fee); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); Broker.setProvisional(tranNum, appliesTo, fee, brokerId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, appliesTo, brokerId, feeDefnId, x, numRows; Double fee; Table provisional; String sqlStr; tranNum = 25680; provisional = Table.tableNew(); try { sqlStr = "select prov_type, broker_id, applies_to, reserved_amt from ab_tran_provisional where " + " prov_status = " + PROV_STATUS.RESERVED_PROV_STATUS.toInt() + " and tran_num = " + tranNum; DBaseTable.execISql(provisional, sqlStr); numRows = provisional.getNumRows(); if (numRows <= 0) { provisional.destroy(); return; } numRows = provisional.getNumRows(); for(x=1;x<=numRows;x++) { fee = provisional.getDouble("reserved_amt", x) + 10.0; appliesTo = provisional.getInt("applies_to", x); brokerId = provisional.getInt("broker_id", x); feeDefnId = provisional.getInt("prov_type", x); Broker.setProvisional(tranNum, appliesTo, fee, brokerId, feeDefnId); } } catch (OException e) { provisional.destroy(); throw new OException (e.getMessage()); } provisional.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table beforeFeeMod, afterFeeMod; int tranNum; // The transaction number containing the broker fee to modify. tranNum = 21685; beforeFeeMod = Broker.getTranProvisional(tranNum); beforeFeeMod.viewTable(); Broker.modifyProvisionalCurrency(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); Broker.modifyProvisionalRate(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), 0.05); Broker.modifyProvisionalUnit(tranNum, PROVISIONAL_TYPE.OTC_PROV_TYPE.toInt(), Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "EXCO OTC BROKER-BU"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_TYPE_TABLE, "OTC"), Ref.getValue(SHM_USR_TABLES_ENUM.PROV_UNIT_TABLE, "Per Std Size")); afterFeeMod = Broker.getTranProvisional(tranNum); afterFeeMod.viewTable(); beforeFeeMod.destroy(); afterFeeMod.destroy(); } }
```

## Provenance

Embedded pages: `Broker.html`, `Broker_1.html`
