# CollateralManagement

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CollateralManagement extends java.lang.Object`

This class is used for performing Collateral Management tasks including the handling of substitutions and margins for Repo collateral. Additionally, any other functionality that is currently available in the Collateral Manageemnt screen will be available through this class. To update a Repo transaction or its collateral, use the Repo class.

## Constructors

### `CollateralManagement`

```java
public CollateralManagement()
```

No description documented.

## Methods

### `addCollMarginIn`

```java
public static Transaction addCollMarginIn( Transaction repo_tran, int subst_id, int ins_num, int settle_date) throws OException
```

This method is used to add an Inbound Collateral Margin transaction for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new margin. The instrument number to be used for the new margin and the settle date are passed in as arguments. ASSOCIATED_GUI_PROCESS: This function is the equivalent to adding 'Margin IN' on the 'Margin' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo transaction for which to add the margin.
- subst_id - The substitution ID for which to add the margin.
- ins_num - The instrument number to use for the margin transaction.
- settle_date - The settle date for the margin.

**Returns:** The new margin transaction is returned if the operation is successful, and a NULL is returned if the operation fails.This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPOCM_AddCollMarginIn

### `addCollMarginOut`

```java
public static Transaction addCollMarginOut( Transaction repo_tran, int subst_id, int ins_num, int settle_date) throws OException
```

This method is used to add an Outbound Collateral Margin transaction for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new margin. The instrument number to be used for the new margin and the settle date are passed in as arguments. ASSOCIATED_GUI_PROCESS: This function is the equivalent to adding 'Margin OUT' on the 'Margin' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo for which to create the margin.
- subst_id - The substitution ID for which to create the margin.
- ins_num - The instrument number to use for the margin transaction.
- settle_date - The settle date to use for the margin.

**Returns:** The new margin transaction is returned if the operation is successful, and a NULL is returned if the operation fails.This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPOCM_AddCollMarginOut

### `createCollSubstitution`

```java
public static Table createCollSubstitution( Table coll_tran_tbl, int subst_method, int settle_date) throws OException
```

This function is used to create a Collateral Substitution for the given table of Collateral transactions. The substitution method and settle date are passed in. A table containing the offset transactions for each of the collateral is returned. The name of the column containing the transaction is called 'subst_tran'. These are the actual offset transactions and not copies of them. When finished using this table, use destroyTranTable() to free up the memory resources of the table. Do not use Table.destroy() as it will destroy the collateral. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: This function is equivalent to selecting collateral and clicking on the 'Substitute' tab on the Collateral Management screen.

**Parameters**
- coll_tran_tbl -
- subst_method -
- settle_date -

**Returns:** A table containing the offset transaction(s) is returned if the operation is successful, and a null value is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPOCM_CreateCollSubstitution

### `addCollToSubstitution`

```java
public static Transaction addCollToSubstitution( Transaction repo_tran, int subst_id, int ins_num) throws OException
```

This method is used to add collateral for the specified substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. The Repo transaction and substitution ID for which the collateral is to be added is passed in as an argument along with the instrument number to be used for the new collateral. ASSOCIATED_GUI_PROCESS: This function is equivalent to selecting a new Substitution Method from the 'Substitute' tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo for which to add the substitution collateral.
- subst_id - The substitution ID for which to add the collateral.
- ins_num - The instrument number to use for the new collateral.

**Returns:** The new collateral transaction is returned if the operation is successful, and a NULL is returned if the operation fails.This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPOCM_AddCollToSubstitution

### `getCollSubstTable`

```java
public static Table getCollSubstTable( Transaction coll_tran) throws OException
```

This function is used to retrieve the substitution table for the given substitution offset collateral transaction. If a collateral transaction has been substituted, it will have entries for the offset collateral (all other transactions will have zero values) . This is the same table that is available from the Repo Aux Collateral table and should not be destroyed. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The offset collateral for which to get the substitution table.

**Returns:** A table with the substitution details are returned for an substitution offset transaction. A table with zero values is returned for other types of collateral transactions. A null value is returned if an error occurs.

**Throws**
- OException

**AvsFunction:** REPO_GetCollSubstTable

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollSubstTranTableIn`

```java
public static Table getCollSubstTranTableIn( Transaction repo_tran, int subst_id) throws OException
```

This method is used to retrieve a table containing Transaction pointers of the Inbound Substitution transactions for the given Repo transaction and substitution ID. Depending on the collateral being substituted, the table will either contain the offset transaction(s), or the collateral transaction(s) which are used to substitute the original collateral. The name of the column containing the transaction is called 'subst_tran'. These are the actual substitution transactions and not copies of them. When finished using this table, use destroyTranTable() to free up the memory resources of the table. Do not use Table.estroy() as it will destroy the collateral transactions within the table, which would cause memory corruption. ASSOCIATED_GUI_PROCESS: The transactions included in the table should be the same as those transactions displayed in the 'Collateral IN' blotter of the "Substitute" tab in the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to get the inbound substitution table.
- subst_id - The substitution ID for which to get the inbound substitution table.

**Returns:** This returns a table of transactions if successful, and a null value if the operation fails.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollSubstTranTableIn

### `getCollSubstTranTableOut`

```java
public static Table getCollSubstTranTableOut( Transaction repo_tran, int subst_id) throws OException
```

This method is used to retrieve a table containing Transaction pointers of the Outbound Substitution transactions for the given Repo transaction and substitution ID. Depending on the collateral being substituted, the table will either contain the offset transaction(s), or the collateral transaction(s) which are used to substitute the original collateral. The name of the column containing the transaction is called 'subst_tran'. These are the actual substitution transactions and not copies of them. When finished using this table, use destroyTranTable() to free up the memory resources of the table. Do not use Table.estroy() as it will destroy the collateral transactions within the table, which would cause memory corruption. ASSOCIATED_GUI_PROCESS: The transactions included in the table should be the same as those transactions displayed in the 'Collateral OUT' blotter of the "Substitute" tab in the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to get the outbound substitution table.
- subst_id - The substitution ID for which to get the outbound substitution table.

**Returns:** This returns a table of transactions if successful, and a null value if the operation fails.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollSubstTranTableOut

### `getMarginTranTable`

```java
public static Table getMarginTranTable( Transaction repo_tran, int subst_id) throws OException
```

This method is used to retrieve a table containing Transaction pointers of the Margin transactions for the given Repo Collateral. The substitution ID specifies which margin group to get. The name of the column containing the transaction is called 'margin_tran'. These are the actual margin transactions and not copies of them. When finished using this table, use destroyTranTable() to free up the memory resources of the table. Do not use Table.destroy() as it will destroy the collateral transactions within the table, which would cause memory corruption. ASSOCIATED_GUI_PROCESS: The transactions included in the table are the same as those that would be displayed in the 'Margin IN' or 'Margin OUT' blotter of the 'Margin' tab in the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo for which to retrieve the margin transaciton table.
- subst_id - The substitution ID of the margin.

**Returns:** A table of transactions is returned if the operation succeeds and a null value is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPOCM_GetMarginTranTable

### `getSubstitutionMethod`

```java
public static int getSubstitutionMethod( Transaction repo_tran, int subst_id) throws OException
```

This method is used to get the substitution method for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo for which to retrieve the substitution method.
- subst_id - The substitution ID for which to retrieve the substitution method.

**Throws**
- OException - An OException is returned if the operation fails.

**AvsFunction:** REPOCM_GetSubstitutionMethod

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `setSubstitutionMethod`

```java
public static int setSubstitutionMethod( Transaction repo_tran, int subst_id, int subst_method) throws OException
```

This function is used to set the substitution method for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. ASSOCIATED_GUI_PROCESS: This function is equivalent to entering a newSubstitution Method from the 'Substitute' tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to set the substitution method.
- subst_id - The substitution ID for which to set the substitution method.
- subst_method - The new substitution method to use for the subsitution.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_SetSubstitutionMethod

### `getSubstSettleDate`

```java
public static int getSubstSettleDate( Transaction repo_tran, int subst_id) throws OException
```

This method is used to get the settle date for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo for which to retrieve the settle date.
- subst_id - The substitution ID for which to retrieve the settle date.

**Throws**
- OException - An OException is returned if the operation fails.

**AvsFunction:** REPOCM_GetSubstSettleDate

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `setSubstSettleDate`

```java
public static int setSubstSettleDate( Transaction repo_tran, int subst_id, int settle_date) throws OException
```

This function is used to set the settle date for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. ASSOCIATED_GUI_PROCESS: This function is equivalent to entering a new Settle Date from the 'Substitute' tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to set the settle date.
- subst_id - The substitution ID for which to set the settle date.
- settle_date - The new settle date for the subsitution.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_SetSubstSettleDate

### `getMarginSettleDate`

```java
public static int getMarginSettleDate( Transaction repo_tran, int subst_id) throws OException
```

This method is used to get the settle date for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new margin. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo for which to retrieve the settle date.
- subst_id - The substitution ID for which to retrieve the settle date.

**Throws**
- OException - An OException is returned if the operation fails.

**AvsFunction:** REPOCM_GetMarginSettleDate

### `setMarginSettleDate`

```java
public static int setMarginSettleDate( Transaction repo_tran, int subst_id, int settle_date) throws OException
```

This function is used to set the margin settle date for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new margin. ASSOCIATED_GUI_PROCESS: This function is equivalent to entering a new Settle Date from the 'Margin' tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to set the settle date.
- subst_id - The substitution ID for which to set the settle date.
- settle_date - The new settle date for the margin.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_SetMarginSettleDate

### `getCollSettleProceedsIn`

```java
public static double getCollSettleProceedsIn( Transaction repo_tran, int subst_id) throws OException
```

This method is used to calculate the Inbound Settle Proceeds for the given Repo transaction and substitution ID. ASSOCIATED_GUI_PROCESS: The calculation is the same as the one done for the 'Settle Proceeds In' value on the 'Substitute' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to retrieve the value.
- subst_id - The substitution ID for which to retrieve the value.

**Returns:** The inbound settle proceeds is returned.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollSettleProceedsIn

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollSettleProceedsOut`

```java
public static double getCollSettleProceedsOut( Transaction repo_tran, int subst_id) throws OException
```

This method is used to calculate the Outbound Settle Proceeds for the given Repo transaction and substitution ID. ASSOCIATED_GUI_PROCESS: The calculation is the same as the one done for the 'Settle Proceeds Out' value on the 'Substitute' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to retrieve the value.
- subst_id - The substitution ID for which to retrieve the value.

**Returns:** The outbound settle proceeds is returned.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollSettleProceedsOut

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollateralValueIn`

```java
public static double getCollateralValueIn( Transaction repo_tran, int subst_id) throws OException
```

This method is used to calculate the Inbound Settle Proceeds for the given Repo transaction and substitution ID. ASSOCIATED_GUI_PROCESS: The calculation is the same as the one done for the 'Settle Proceeds In' value on the 'Substitute' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo transaction for which to retrieve the value.
- subst_id - The substitution ID for which to retrieve the value.

**Returns:** The inbound collateral value is returned.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollateralValueIn

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollateralValueOut`

```java
public static double getCollateralValueOut( Transaction repo_tran, int subst_id) throws OException
```

This method is used to calculate the Outbound Settle Proceeds for the given Repo transaction and substitution ID. ASSOCIATED_GUI_PROCESS: The calculation is the same as the one done for the 'Settle Proceeds Out' value on the 'Substitute' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to retrieve the value.
- subst_id - The substitution ID for which to retrieve the value.

**Returns:** The outbound collateral value is returned.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollateralValueOut

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollCashAmountIn`

```java
public static double getCollCashAmountIn( Transaction repo_tran, int subst_id) throws OException
```

This method is used to calculate the Inbound Cash Amount for the given Repo transaction and substitution ID. ASSOCIATED_GUI_PROCESS: The calculation is the same as the one done for the 'Cash Amount In' value on the 'Substitute' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to retrieve the value.
- subst_id - The substitution ID for which to retrieve the value.

**Returns:** The inbound cash amount is returned.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollCashAmountIn

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollCashAmountOut`

```java
public static double getCollCashAmountOut( Transaction repo_tran, int subst_id) throws OException
```

This method is used to calculate the Outbound Cash Amount for the given Repo transaction and substitution ID. ASSOCIATED_GUI_PROCESS: The calculation is the same as the one done for the 'Cash Amount Out' value on the 'Substitute' tab of the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to retrieve the value.
- subst_id - The substitution ID for which to retrieve the value.

**Returns:** The outbound cash amount is returned.

**Throws**
- OException

**AvsFunction:** REPOCM_GetCollCashAmountOut

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `collMgtReset`

```java
public static int collMgtReset( Transaction repo_tran) throws OException
```

This method is used to cancel any substitutions or margins that were being updated but have not been processed. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo for which to perform the collateral management reset.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_CollMgtReset

### `getMarginDirection`

```java
public static int getMarginDirection( Transaction repo_tran, int subst_id) throws OException
```

This method is used to get the direction of the margin for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. The following may be returned: -1 : Margin OUT 1 : Margin IN MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The transaction for which to get the margin direction.
- subst_id - The substitution ID of the margin.

**Returns:** This returns a -1 if the direction is OUT, and a 1 if the direction is IN. A value of zero is returned of the operation fails.

**Throws**
- OException

**AvsFunction:** REPOCM_GetMarginDirection

### `toggleMarginDirection`

```java
public static int toggleMarginDirection( Transaction repo_tran, int subst_id) throws OException
```

This function is used toggle the direction of the margin for the given Repo transaction and substitution ID. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. ASSOCIATED_GUI_PROCESS: This is equivalent to clicking on either the 'Margin IN' or 'Margin OUT' radio buttons on the "Margin" tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo for which to toggle the margin.
- subst_id - The substitution ID for which to toggle the margin.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_ToggleMarginDirection

### `processSubstitution`

```java
public static int processSubstitution( Transaction repo_tran, int subst_id, TRAN_STATUS_ENUM action_status) throws OException
```

This method is used to process substitution for the given Repo transaction and substitution ID to the given status. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new substitution. The status may be one of values within the COLLATERAL_ACTION_STATUS enumeration. ASSOCIATED_GUI_PROCESS: This is equivalent to clicking on the Process button on the 'Substitute' tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to process the substitution.
- subst_id - The substitution ID for which to process the substitution.
- action_status - The action status for the subsitution.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_ProcessSubstitution

### `processMargin`

```java
public static int processMargin( Transaction repo_tran, int subst_id, TRAN_STATUS_ENUM action_status) throws OException
```

This method is used to process margin for the given Repo transaction and substitution ID to the given status. Note that the substitution ID is a TRANF field ? TRANF_COLL_SUBST_ID, and that a value of zero denotes a new margin.The status may be one of values within the COLLATERAL_ACTION_STATUS enumeration. ASSOCIATED_GUI_PROCESS: This is equivalent to clicking on the Process button on the 'Margin' tab on the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to process the margin.
- subst_id - The substitution ID for which to process the margin.
- action_status - The action status for the margin.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPOCM_ProcessMargin

### `processRepo`

```java
public static int processRepo( Transaction repo_tran, TRAN_STATUS_ENUM action_status) throws OException
```

This method is used to process a Repo transaction to the action status specified. The collateral within the Repo will be processed to the status set by the TRANF_COLLATERAL_ACTION_STATUS field. ASSOCIATED_GUI_PROCESS: This is equivalent to processing a Repo transaction from the Repo Input screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction to process.
- action_status - The action status to which to process the repo.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_ProcessTran

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `addCollateral`

```java
public static Transaction addCollateral( Transaction repo_tran, int tran_num, double position) throws OException
```

This method adds a new collateral to the given Repo transaction with the specified transaction number of the instrument used for creating the collateral, Additionally, the position to be used for the new collateral is passed in. Note that the Repo transaction is not needed as an argument since the collateral transaction has a reference to it. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo transaction for which to add the collateral.
- tran_num - The transaction number of the instrument used for creating the collateral.
- position - The position for the new collateral.

**Returns:** The new collateral Transaction is returned if the operation succeeds and a null is returned if the operation fails. This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPO_AddCollateral

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetrieveCopyTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table tranViewTbl = null; int tranNum = 27185; int insTranNum = 23373; try { OConsole.oprint("\n\n\nCreating a copy of Repo Tran # [" + tranNum + "]...\n"); tran = Transaction.repoLoadTranCopy(tranNum); OConsole.oprint("\n\tAdding collateral with Ins tran # [" + insTranNum + "]...\n"); coll = tran.repoAddCollateral(insTranNum, 5.0); tranViewTbl = createTranDataTable(coll, "coll_data"); tran.repoGetAuxTable().viewTable(); // show aux table after loading tran copy and adding a collateral tranViewTbl.viewTable(); // show contents of newly created collateral OConsole.oprint("\n\tTest completed.\n"); } catch (Exception e) { Util.exitFail("Error adding collateral " + tranNum + ": " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }

### `addCollateral`

```java
public static Transaction addCollateral( Transaction repo_tran, int ins_num) throws OException
```

This method adds a collateral transaction to the given Repo transaction using the specified instrument number. The position is set to 1.0, as it is not passed in as an argument. Note that the Repo transaction is not needed as an argument since the collateral transaction has a reference to it. ASSOCIATED_GUI_PROCESS: This method provides the feature which is equivalent to adding collateral on the Repo screen. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- repo_tran - The repo transaction for which the collateral is added.
- ins_num - The instrument number to use for the new collateral.

**Returns:** The new collateral transaction is returned if the operation succeeds and a null is returned if the operation fails. This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPO_AddCollateralByInsNum

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `deleteCollateral`

```java
public static int deleteCollateral( Transaction coll_tran) throws OException
```

This function is used to delete an existing Collateral transaction for a repo. The collateral to be deleted is passed in as an argument. The Repo transaction is not needed as an argument since the collateral transaction has a reference to it. Once this method is executed, the collateral table for the Repo trade will be updated to exclude the given collateral. The collateral to be deleted must not be a processed transaction. If you wish to remove collateral that has already been processed, set the TRANF_COLLATERAL_ACTION_STATUS field to TRAN_STATUS_CANCELLED and process the Repo transaction. ASSOCIATED_GUI_PROCESS: This method is equivalent to deleting a Collateral transaction from the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The collateral transaction to delete.

**Throws**
- OException - An OException is thrown if the operation fails. This includes attempting to delete a collateral transaction that has already been processed.

**AvsFunction:** REPO_DeleteCollateral

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `copyCollateral`

```java
public static Transaction copyCollateral( Transaction coll_tran) throws OException
```

This method is used to create a new Collateral transaction from existing collateral. The collateral to be copied is passed in as an argument and must exist within the same Repo transaction for which you wish to add the collateral. Once this method is executed, the collateral table for the Repo trade will be updated to include the new collateral. Note that the Repo transaction is not needed since the Collateral transaciton has a reference to it. ASSOCIATED_GUI_PROCESS: This method is equivalent to copying a collateral transaction from the Repo or Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The collateral transaction to copy.

**Returns:** The new collateral Transaction will be returned if the operation succeeds, and a null is returned if the operation fails. This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPO_CopyCollateral

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollTranTable`

```java
public static Table getCollTranTable( Transaction repo_tran) throws OException
```

This method is used to get a table of Collateral transactions for the given Repo transaction including substitutions and margins. The name of the column containing the transaction is called 'coll_tran'. These are the actual collateral transactions and not copies of them. When finished using this table, use destroyTranTable() to free up the memory resources of the table. Do not use Table.destroy() as it will destroy the collateral transactions within the table, which would cause memory corruption. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to get the collateral transactions.

**Returns:** A table of transactions is returned if the operation is successful, and a null value is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetCollTranTable

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `destroyTranTable`

```java
public static int destroyTranTable( Table tran_tbl) throws OException
```

This method is used to destroy a transaction table created with a Repo function. Methods which create tables which need to be destroyed using this method will explicitly state the use of destroyTranTable(). This includes getCollTranTable (), getCollSubstTranTableIn(),getCollSubstTranTableOut() and getMarginTranTable (). MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran_tbl -

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_DestroyTranTable

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

## Source examples

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetrieveCopyTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table tranViewTbl = null; int tranNum = 27185; int insTranNum = 23373; try { OConsole.oprint("\n\n\nCreating a copy of Repo Tran # [" + tranNum + "]...\n"); tran = Transaction.repoLoadTranCopy(tranNum); OConsole.oprint("\n\tAdding collateral with Ins tran # [" + insTranNum + "]...\n"); coll = tran.repoAddCollateral(insTranNum, 5.0); tranViewTbl = createTranDataTable(coll, "coll_data"); tran.repoGetAuxTable().viewTable(); // show aux table after loading tran copy and adding a collateral tranViewTbl.viewTable(); // show contents of newly created collateral OConsole.oprint("\n\tTest completed.\n"); } catch (Exception e) { Util.exitFail("Error adding collateral " + tranNum + ": " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }
```

## Provenance

Embedded pages: `CollateralManagement.html`, `CollateralManagement_1.html`
