# Repo

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Repo extends java.lang.Object`

This class is used for the handling of Repo transactions. The functionality includes creating, updating and processing repo transactions and their collateral. Repo functionality that has been implemented in the Transaction class will be deprecated as those methods will now be available in this class. Additionally, any Collateral Management functionality will be available in the CollateralManagement class.

## Constructors

### `Repo`

```java
public Repo()
```

No description documented.

## Methods

### `getAuxTable`

```java
public static Table getAuxTable( Transaction tran) throws OException
```

This replaces the Transaction.repoGetAuxTable () method. This method retrieves the Aux table for a Repo transaction. Note that the table should not be modified or destroyed, as it could cause corruption to the Repo deal. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- tran -

**Returns:** The Aux table is returned if the operation succeeds and a null is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetAuxTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table argt = Util.NULL_TABLE, repo_aux_table; tran = Transaction.getTranFromTranArrayN(argt, 0, "tna"); repo_aux_table = Repo.getAuxTable(); } }

### `getSpotPrice`

```java
public static double getSpotPrice( Transaction tran) throws OException
```

This replaces the Transaction.repoGetSpotPricel() method. This method retrieves the spot price for the given collateral transaction. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran - The collateral transaction.

**Returns:** Returns the spot price for the given collateral.

**Throws**
- OException

**AvsFunction:** REPO_GetSpotPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran, coll_tran; Table repo_aux_table, coll_table, argt = Util.NULL_TABLE; double spotpx; tran = Transaction.getTranFromTranArrayN(argt, 0, "tna"); coll_table = Repo.getCollTranTable(tran); for (int i = 1; i <= coll_table.getNumRows(); i++){ coll_tran = coll_table.getTran("coll_tran", i); spotpx = Repo.getSpotPrice(coll_tran); //... } } }

### `loadTran`

```java
public static Transaction loadTran(int tran_num) throws OException
```

This replaces the Transaction.repoLoadTran() method. This method loads the Repo transaction with the given transaction number. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran_num - This is the transaction number of the repo to load.

**Returns:** The Transaction with the specified transaction number is returned if the operation succeeds, and a null value is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_LoadTran

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `loadTranCopy`

```java
public static Transaction loadTranCopy(int tran_num) throws OException
```

This replaces Transaction.repoLoadTranCopy() This method loads a copy of a Repo transaction with the given transaction number. ASSOCIATED_GUI_PROCESS: This method is equivalent to loading a Repo in the Repo Input screen and then selecting 'Instrument->Clear->Instrument Number' from the menu. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran_num - The repo transaction number from which to create a copy.

**Returns:** This method returns a copy of the specified transaction if the operation succeeds, and a null value if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_LoadTranCopy

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetrieveCopyTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table tranViewTbl = null; int tranNum = 27185; int insTranNum = 23373; try { OConsole.oprint("\n\n\nCreating a copy of Repo Tran # [" + tranNum + "]...\n"); tran = Repo.loadTranCopy(tranNum); OConsole.oprint("\n\tAdding collateral with Ins tran # [" + insTranNum + "]...\n"); coll = Repo.addCollateral(tran, insTranNum, 5.0); tranViewTbl = createTranDataTable(coll, "coll_data"); Repo.getAuxTable(tran).viewTable(); // show aux table after loading tran copy and adding a collateral tranViewTbl.viewTable(); // show contents of newly created collateral OConsole.oprint("\n\tTest completed.\n"); } catch (Exception e) { Util.exitFail("Error adding collateral " + tranNum + ": " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }

### `processRepo`

```java
public static int processRepo( Transaction repo_tran, TRAN_STATUS_ENUM action_status) throws OException
```

This replaces Transaction.repoProcessTran(). This method processes a Repo transaction to the given status. The collateral will be processed to the status specified in the Aux table of the Repo (which can be retrieved through repoGetAuxTable). If you wish to modify the collateral status, set the collateral transaction'sTRANF_COLLATERAL_ACTION_STATUS field using a status from the COLLATERAL_ACTION_STATUS enumeration. PREREQUISITES: An OException is thrown if the operation fails. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The Repo transaction to process.
- action_status - The status to which to process the transaction.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_ProcessTran

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `recalculateTran`

```java
public static int recalculateTran( Transaction tran) throws OException
```

This replaces Transaction.repoRecalculateTran(). This method recalculates dependent values after a Repo deal is modified. It needs to be called after modifying after modifying internal non-Tranf values of a Repo deal which may affect other parts of the deal (this is not recommended). Using setField() does NOT require a call to this method. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran - The repo transaction.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_RecalculateTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran; Table repo_aux_table, coll_table; tran_num = 12345; tran = Repo.loadTran(tran_num); repo_aux_table = Repo.getAuxTable(tran); coll_table = repo_aux_table.getTable("coll_table", 1); for (int i = 1; i <= coll_table.getNumRows(); i++){ // setting a value in this manner is NOT recommended, set the collateral TRANF Field instead coll_table.setDouble("haircut", i, 101.5); } try { tran.repoRecalculateTran(); tran.repoProcessTran(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (Exception e) { OConsole.oprint("Error processing transaction " + tran_num + ": " + e.toString()); } } }

### `getRepoTranFromCollateral`

```java
public static Transaction getRepoTranFromCollateral( Transaction coll_tran) throws OException
```

This method returns the Repo transaction for the given collateral transaction. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The collateral transaction for which to get the Repo transaction.

**Returns:** The Repo transaction is returned if the operation succeeds and a null value is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetTranFromCollateral

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran, collRepoTran; Table repo_aux_table, coll_table; tran_num = 12345; tran = Transaction.repoLoadTran(tran_num); repo_aux_table = tran.repoGetAuxTable(); coll_table = Repo.getCollTranTable(tran); for (int i = 1; i <= coll_table.getNumRows(); i++){ collRepoTran = coll_table.getTran(1, i); // ... collRepoTran should be the same as tran ... } } }

### `createNew`

```java
public static Transaction createNew() throws OException
```

This replaces the Transaction.repoCreateNew() method. This method creates a new Repo transaction with no collateral. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** This method returns a new Repo transaction if the operation succeeds and a null value if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_CreateNew

**Example:** package com.customer.TestRepoAction; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestRepoNew implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; int tran_num = 29655; tran = Repo.CreateNew(); if (Transaction.isNull(tran) == 0) { tran.setInternalBunit(20005); tran.setInternalPortfolio(20002); tran.setExternalBunit(20016); tran.setExternalLentity(20036); if(Repo.addCollateral(tran, tran_num, 9.9)!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error Adding Repo Collateral on transaction #" + tran_num); } tran_num = 29664; if(Repo.addCollateral(tran, tran_num, 6.3)!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error Adding Repo Collateral on transaction #" + tran_num); } Repo.recalculateTran(tran); if (Repo.processTran(tran, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error processing transaction " + tran_num); } } } }

### `addCollateral`

```java
public static Transaction addCollateral( Transaction repo_tran, int tran_num, double position) throws OException
```

This replaces the Transaction.repoAddCollateral() method. This method adds a new collateral to the given Repo transaction with the specified transaction number of the instrument used for creating the collateral, Additionally, the position to be used for the new collateral is passed in. Note that the Repo transaction is not needed as an argument since the collateral transaction has a reference to it. MINIMUM_SYSTEM_VERSION: V12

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

This method is used to delete an existing Collateral transaction for a repo. The collateral to be deleted is passed in as an argument. Once this method is executed, the collateral table for the Repo trade will be updated to exclude the given collateral. In order to remove an existing the collateral permanently, you will need to process the Repo transaction. Note that the Repo transaction is not needed as an argument since the collateral transaction has a reference to it. ASSOCIATED_GUI_PROCESS: This method is equivalent to deleting a Collateral transaction from the Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The collateral transaction to be deleted.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_DeleteCollateral

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `copyCollateral`

```java
public static Transaction copyCollateral( Transaction coll_tran) throws OException
```

This method is used to create a new Collateral transaction from existing collateral. The collateral to be copied is passed in as an argument and must exist within the same Repo transaction for which you wish to add the collateral. Once this method is executed, the collateral table for the Repo trade will be updated to include the new collateral. Note that the Repo transaction is not needed since the Collateral transaciton has a reference to it. ASSOCIATED_GUI_PROCESS: This method is equivalent to copying a collateral transaction from the Repo or Collateral Management screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The collateral transaction to be copied.

**Returns:** The new collateral Transaction will be returned if the operation succeeds, and a null is returned if the operation fails. This is the actual transaction that is created, not a copy. Therefore this transaction should not be destroyed since it would cause memory corruption.

**Throws**
- OException

**AvsFunction:** REPO_CopyCollateral

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollTranTable`

```java
public static Table getCollTranTable( Transaction repo_tran) throws OException
```

This method is used to get a table of Collateral transactions for the given Repo transaction including substitutions and margins. The field name for the transaction column is 'coll_tran'. These are the actual collateral transactions and not copies of them. When finished using this table, use Repo.destroyTranTable() to free up the memory resources of the table. Do not use Table.destroy() as it will destroy the collateral transactions within the table, which would cause memory corruption. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to retrieve the collateral transaction table.

**Returns:** This method returns a Table of collateral transaction if the operation succeeds and a null value if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetCollTranTable

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `destroyTranTable`

```java
public static int destroyTranTable( Table tran_tbl) throws OException
```

This method is used to destroy a Transaction Table created by either a Repo or CollateralManagement method. The table created by Repo.getCollTranTable() should be destroyed using this method. The Table.destroy() method should not be used as it could cause memory corruption. All other Table objects should not be destroyed in this manner unless specifed within the method that creates it. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran_tbl - The Transaction Table to be destroyed.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_DestroyTranTable

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getCollSubstTable`

```java
public static Table getCollSubstTable( Transaction coll_tran) throws OException
```

This method retrieves the collateral substitution table for the given collateral. If a collateral has been substituted, there will be an entry for the offset collateral. This is the same table that is available from the Repo Aux Collateral table and should not be modified or destroyed since doing so may corrupt the repo transaction. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - The collateral transaction for which to retrieve the substitution table.

**Returns:** The substitution table will be returned if the operation succeeds, and a null value will be returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetCollSubstTable

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getInterestOnDemandTable`

```java
public static Table getInterestOnDemandTable( Transaction repo_tran) throws OException
```

This method retrieves the Interest On Demand table for the given Repo transaction. This is the same table that is available from the Repo Aux table. It must not be modified or destroyed since doing so may corrupt the Repo transaction. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- repo_tran - The repo transaction for which to get the Interest On Demand table.

**Returns:** The Interest On Demand table is returned if the operation succeeds, and a null is returned if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetInterestOnDemandTable

### `calculateFaceValue`

```java
public static int calculateFaceValue( Transaction coll_tran) throws OException
```

This method is used to calculate the Face Value for the given Collateral transaction. The Repo transaction must be in 'Target' mode in order for the calculation to take place, which may be done by setting a new value for the 'Settle Proceeds' of the Repo Transaction. Note that the Repo transaction is not needed since the collateral transaction has a reference to it. PREREQUISITES: The Repo transaction must be in 'Target' mode in order for the calculation to take place, which may be done by setting a new value for the 'Settle Proceeds' of the Repo Transaction. ASSOCIATED_GUI_PROCESS: This method is equivalent to clicking on the 'Calc Face Value' button on the Repo screen and then selecting 'Solve Face Value' from the list. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - This is the collateral transaction for which to calculate the Face Value.

**Throws**
- OException - An OException is thrown if an error occurs while calculating or adjusting the Repo and Collateral values.

**AvsFunction:** REPO_CalculateFaceValue

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `calculateSettlePrice`

```java
public static int calculateSettlePrice( Transaction coll_tran) throws OException
```

This method is used to calculate the Settle Price for the given Collateral transaction. The Repo transaction must be in 'Target' mode in order for the calculation to take place, which may be done by setting a new value for the 'Settle Proceeds' of the Repo transaction. Note that the Repo transaction is not needed as an argument since the collateral transaction has a reference to it. PREREQUISITES: The Repo transaction must be in ?Target? mode in order for the calculation to take place, which may be done by setting a new value for the ?Settle Proceeds? of the Repo transaction. ASSOCIATED_GUI_PROCESS: This method is equivalent to clicking on the 'Calc Face Value' button on the Repo screen and then selecting 'Solve Price' from the list. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- coll_tran - This is the collateral transaction for which to calculate the Settle Price.

**Throws**
- OException - An OException is thrown if an error occurs while calculating or adjusting the Repo and Collateral values.

**AvsFunction:** REPO_CalculateSettlePrice

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `getHaircutScriptId`

```java
public static int getHaircutScriptId() throws OException
```

This method returns the Haircut script ID. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** This method returns the script ID when successful, a 0 if no script is defined, and a -1 if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetHaircutScriptId

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class HaircutScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20702; OConsole.oprint("\n\n\nTesting the modification of the Haircut script ID...\n\n"); origScriptId = Repo.getHaircutScriptId(); OConsole.oprint("The original Repo Haircut script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getHaircutScriptName(); OConsole.oprint("The original Repo Haircut script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [" + newScriptId + "].\n"); Repo.setHaircutScriptId(newScriptId); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [0].\n"); Repo.setHaircutScriptId(0); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + scriptName + "].\n"); Repo.setHaircutScriptByName(scriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + origScriptName + "].\n"); Repo.setHaircutScriptByName(origScriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script Name = [" + scriptName + "].\n"); } }

### `getHaircutScriptName`

```java
public static java.lang.String getHaircutScriptName() throws OException
```

This method returns the Haircut script name. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** This method returns the script name when successful, an empty string if no script is defined, and a NULL if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetHaircutScriptName

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class HaircutScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20702; OConsole.oprint("\n\n\nTesting the modification of the Haircut script ID...\n\n"); origScriptId = Repo.getHaircutScriptId(); OConsole.oprint("The original Repo Haircut script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getHaircutScriptName(); OConsole.oprint("The original Repo Haircut script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [" + newScriptId + "].\n"); Repo.setHaircutScriptId(newScriptId); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [0].\n"); Repo.setHaircutScriptId(0); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + scriptName + "].\n"); Repo.setHaircutScriptByName(scriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + origScriptName + "].\n"); Repo.setHaircutScriptByName(origScriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script Name = [" + scriptName + "].\n"); } }

### `setHaircutScriptId`

```java
public static int setHaircutScriptId(int script_id) throws OException
```

This method sets the Haircut script to the given script ID. ASSOCIATED_GUI_PROCESS: This is equivalent to setting the 'Haircut Script' value from the 'Repo OpenJVS Scripts' pop-up window which is available from the 'Misc->Repo Scripts' menu of the Repo screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- script_id - The script ID to be used.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_SetHaircutScriptId

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class HaircutScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20702; OConsole.oprint("\n\n\nTesting the modification of the Haircut script ID...\n\n"); origScriptId = Repo.getHaircutScriptId(); OConsole.oprint("The original Repo Haircut script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getHaircutScriptName(); OConsole.oprint("The original Repo Haircut script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [" + newScriptId + "].\n"); Repo.setHaircutScriptId(newScriptId); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [0].\n"); Repo.setHaircutScriptId(0); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + scriptName + "].\n"); Repo.setHaircutScriptByName(scriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + origScriptName + "].\n"); Repo.setHaircutScriptByName(origScriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script Name = [" + scriptName + "].\n"); } }

### `setHaircutScriptByName`

```java
public static int setHaircutScriptByName(java.lang.String script_name) throws OException
```

This method sets the Haircut script with the given script name. ASSOCIATED_GUI_PROCESS: This is equivalent to setting the 'Haircut Script' value from the 'Repo OpenJVS Scripts' pop-up window which is available from the 'Misc->Repo Scripts' menu of the Repo screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- script_name - The new script name for the Haircut script.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_SetHaircutScriptByName

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class HaircutScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20702; OConsole.oprint("\n\n\nTesting the modification of the Haircut script ID...\n\n"); origScriptId = Repo.getHaircutScriptId(); OConsole.oprint("The original Repo Haircut script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getHaircutScriptName(); OConsole.oprint("The original Repo Haircut script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [" + newScriptId + "].\n"); Repo.setHaircutScriptId(newScriptId); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [0].\n"); Repo.setHaircutScriptId(0); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + scriptName + "].\n"); Repo.setHaircutScriptByName(scriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + origScriptName + "].\n"); Repo.setHaircutScriptByName(origScriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script Name = [" + scriptName + "].\n"); } }

### `getFaceValueScriptId`

```java
public static int getFaceValueScriptId() throws OException
```

This method retrieves the Face Value script ID. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** This method returns the script ID when successful, a 0 if no script is defined, and a -1 if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetFaceValueScriptId

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class FaceValueScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20320; OConsole.oprint("\n\n\nTesting the modification of the Face Value script ID...\n\n"); origScriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The original Repo Face Value script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The original Repo Face Value script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [" + newScriptId + "].\n"); Repo.setFaceValueScriptId(newScriptId); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [0].\n"); Repo.setFaceValueScriptId(0); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + scriptName + "].\n"); Repo.setFaceValueScriptByName(scriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + origScriptName + "].\n"); Repo.setFaceValueScriptByName(origScriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script ID = [" + scriptName + "].\n"); } }

### `getFaceValueScriptName`

```java
public static java.lang.String getFaceValueScriptName() throws OException
```

This method retrieves the Face Value script name. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** This method returns the script name when successful, an empty string if no script is defined, and a NULL if the operation fails.

**Throws**
- OException

**AvsFunction:** REPO_GetFaceValueScriptName

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class FaceValueScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20320; OConsole.oprint("\n\n\nTesting the modification of the Face Value script ID...\n\n"); origScriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The original Repo Face Value script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The original Repo Face Value script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [" + newScriptId + "].\n"); Repo.setFaceValueScriptId(newScriptId); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [0].\n"); Repo.setFaceValueScriptId(0); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + scriptName + "].\n"); Repo.setFaceValueScriptByName(scriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + origScriptName + "].\n"); Repo.setFaceValueScriptByName(origScriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script ID = [" + scriptName + "].\n"); } }

### `setFaceValueScriptId`

```java
public static int setFaceValueScriptId(int script_id) throws OException
```

This method sets the Face Value script with the given script ID. ASSOCIATED_GUI_PROCESS: This is equivalent to setting the 'Face Value Script' value from the 'Repo OpenJVS Scripts' pop-up window which is available from the 'Misc->Repo Scripts' menu of the Repo screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- script_id - The new Face Value script ID.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_SetFaceValueScriptId

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class FaceValueScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20320; OConsole.oprint("\n\n\nTesting the modification of the Face Value script ID...\n\n"); origScriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The original Repo Face Value script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The original Repo Face Value script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [" + newScriptId + "].\n"); Repo.setFaceValueScriptId(newScriptId); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [0].\n"); Repo.setFaceValueScriptId(0); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + scriptName + "].\n"); Repo.setFaceValueScriptByName(scriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + origScriptName + "].\n"); Repo.setFaceValueScriptByName(origScriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script ID = [" + scriptName + "].\n"); } }

### `setFaceValueScriptByName`

```java
public static int setFaceValueScriptByName(java.lang.String script_name) throws OException
```

This method sets the Face Value script with the given script name. ASSOCIATED_GUI_PROCESS: This is equivalent to setting the 'Face Value Script' value from the 'Repo OpenJVS Scripts' pop-up window which is available from the 'Misc->Repo Scripts' menu of the Repo screen. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- script_name - The new Face Value script name.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_SetFaceValueScriptByName

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class FaceValueScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20320; OConsole.oprint("\n\n\nTesting the modification of the Face Value script ID...\n\n"); origScriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The original Repo Face Value script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The original Repo Face Value script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [" + newScriptId + "].\n"); Repo.setFaceValueScriptId(newScriptId); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [0].\n"); Repo.setFaceValueScriptId(0); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + scriptName + "].\n"); Repo.setFaceValueScriptByName(scriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + origScriptName + "].\n"); Repo.setFaceValueScriptByName(origScriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script ID = [" + scriptName + "].\n"); } }

### `setSecurityTran`

```java
public static int setSecurityTran( Transaction repo_tran, int ins_num) throws OException
```

This method creates a new security transaction with the given instrument number and assigns it to the repo deal. This function is only valid for security lending/borrowing repo deals. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- repo_tran - The Repo transaction.
- ins_num - The instrument number to be used for the security.

**Throws**
- OException - An OException is thrown upon failure.

**AvsFunction:** REPO_SetSecurityTran

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateSecurityTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction repoTran = null; Transaction secTran = null; int secInsNum = 24584; Table tranTbl = null; try { OConsole.oprint("\n\nCreating a new Security Lending Repo...\n"); repoTran = Repo.createNew(); OConsole.oprint("\n\tSetting security instrument to [" + secInsNum + "]...\n"); repoTran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", Ref.getName(SHM_USR_TABLES_ENUM.INS_TYPE_TABLE, INS_TYPE_ENUM.security_lending.toInt())); Repo.setSecurityTran(repoTran, secInsNum); // // The deal values are set through the repo transaction // repoTran.setField(TRANF_FIELD.TRANF_NOMINAL.toInt(), 0, "", Double.toString(2000000)); repoTran.setField(TRANF_FIELD.TRANF_PRICE.toInt(), 0, "", Double.toString(98.3)); // // show security transaction values // secTran = Repo.getSecurityTran(repoTran); tranTbl = createTranDataTable(secTran, "Security Tran"); tranTbl.viewTable(); // // add party info, collateral and process deal here // } catch (Exception e) { Util.exitFail("Error creating a Security Transaction : " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOMINAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_PRICE.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOMINAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOMINAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_PRICE.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_PRICE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }

### `getSecurityTran`

```java
public static Transaction getSecurityTran( Transaction repo_tran) throws OException
```

This method returns the security transaction for a security lending/borrowing deal. Note that the security deal itself should not be updated. The repo transaction should be updated instead, and the appropriate updates will be made to the security transaction. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- repo_tran - The Repo transaction.

**Returns:** Returns the security transaction for a security lending/borrowing repo deal, if applicable. Otherwise it returns a null value.

**Throws**
- OException

**AvsFunction:** REPO_GetSecurityTran

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateSecurityTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction repoTran = null; Transaction secTran = null; int secInsNum = 24584; Table tranTbl = null; try { OConsole.oprint("\n\nCreating a new Security Lending Repo...\n"); repoTran = Repo.createNew(); OConsole.oprint("\n\tSetting security instrument to [" + secInsNum + "]...\n"); repoTran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", Ref.getName(SHM_USR_TABLES_ENUM.INS_TYPE_TABLE, INS_TYPE_ENUM.security_lending.toInt())); Repo.setSecurityTran(repoTran, secInsNum); // // The deal values are set through the repo transaction // repoTran.setField(TRANF_FIELD.TRANF_NOMINAL.toInt(), 0, "", Double.toString(2000000)); repoTran.setField(TRANF_FIELD.TRANF_PRICE.toInt(), 0, "", Double.toString(98.3)); // // show security transaction values // secTran = Repo.getSecurityTran(repoTran); tranTbl = createTranDataTable(secTran, "Security Tran"); tranTbl.viewTable(); // // add party info, collateral and process deal here // } catch (Exception e) { Util.exitFail("Error creating a Security Transaction : " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOMINAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_PRICE.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOMINAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOMINAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_PRICE.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_PRICE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }

### `getMinimumCollateralValue`

```java
public static double getMinimumCollateralValue( Transaction repo_tran) throws OException
```

This method returns the minimum collateral value for the repo deal. This value is the minimum collateral needed to cover the amount of the repo or lent security. MINIMUM_SYSTEM_VERSION: V101R1

**Parameters**
- repo_tran - The Repo transaction.

**Returns:** Returns the minimum collateral value for the repo deal.

**Throws**
- OException

**AvsFunction:** REPO_GetMinimumCollateralValue

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; public class RepoMcvTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction repoTran; int tranNum = 12345; double dval; repoTran = Repo.loadTran(tranNum); dval = Repo.getMinimumCollateralValue(repoTran); OConsole.oprint("\n\tMinimum Collateral Value is [" + dval + "]...\n"); } }

### `setCollSubstitutionCount`

```java
public static int setCollSubstitutionCount( Transaction repo_tran, int value) throws OException
```

This function allows users to manually modify the internal counter that keeps track of the number of times substitution had occured on the specified Repo instrument. The internal counter is read-only from GUI. PREREQUISITES: no MINIMUM_SYSTEM_VERSION: V14 SPECIFIC_CONTEXT: no

**Parameters**
- repo_tran - repo transaction
- value - new substitution count

**Throws**
- OException - An OException is thrown upon failure.

**AvsFunction:** REPO_setCurrentCollSubstitutionCount

**Example:** package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; int current, max; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); Repo.setCollSubstitutionCount(tran, 2); tran.repoProcessTran(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); Repo.getAuxTable(tran).viewTable(); } catch (Exception e) { Util.exitFail("Error reading Collateral Substitution Count fields for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }

### `mature`

```java
public static int mature( Transaction repo_tran) throws OException
```

This method performs a mature on a given Repo transaction. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- repo_tran - The Repo transaction to mature.

**Returns:** This methods returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_Mature

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OException; import com.olf.openjvs.Repo; public class OpenRepoMatureTest implements IScript { public void execute(IContainerContext context) throws OException { try { int tranNum = 73091; Transaction tran = Repo.loadTran(tranNum); Repo.mature(tran); } catch (OException e) { OConsole.oprint(e.getMessage() + "\n"); } return; } }

### `undoRoll`

```java
public static int undoRoll(int tran_num) throws OException
```

This replaces the Transaction.repoUndoRoll() method. This method performs an Undo of the last roll done on a Repo transaction for the given transaction number. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The Repo transaction number.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException - An OException is thrown upon failure.

**AvsFunction:** REPO_UndoRoll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Repo.undoRoll(54436); } catch (OExceptopn e) { OConsole.oprint(e.getMessage() + "\n"); } return; } }

### `roll`

```java
public static int roll(int tran_num, int new_date_jd, double new_rate) throws OException
```

This method rolls the transaction with the given transaction number to the specified date and rate.This replaces the Transaction.repoRoll() method. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - The Repo transaction number to roll.
- new_date_jd - The date to roll to.
- new_rate - The rate to roll to.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** REPO_Roll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int currentDateJd = OCalendar.getCurrentSessionDate(); int maturityDateJd = OCalendar.parseString("01-Jan-2001", -1, currentDateJd); Repo.roll(54436, maturityDateJd , 0.0874); } catch (OExceptopn e) { OConsole.oprint(e.getMessage() + "\n"); } return; } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table argt = Util.NULL_TABLE, repo_aux_table; tran = Transaction.getTranFromTranArrayN(argt, 0, "tna"); repo_aux_table = Repo.getAuxTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran, coll_tran; Table repo_aux_table, coll_table, argt = Util.NULL_TABLE; double spotpx; tran = Transaction.getTranFromTranArrayN(argt, 0, "tna"); coll_table = Repo.getCollTranTable(tran); for (int i = 1; i <= coll_table.getNumRows(); i++){ coll_tran = coll_table.getTran("coll_tran", i); spotpx = Repo.getSpotPrice(coll_tran); //... } } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ShowRepoDataTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table substTbl = null; Table collTbl = null; int tranNum = 27144; int tranType; int dealNum; int i, nRows; int substId; int iVal; double dVal; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nShowing info for Repo with Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show initial aux table (contains collateral table) collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); for (i=1; i<=nRows; i++) { coll = collTbl.getTran(1, i); tranType = coll.getTranType(); dealNum = coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); OConsole.oprint("\n\nChecking collateral with Deal # [" + dealNum + "]...\n"); if (tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_ACCRUED.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_DVP.toInt() || tranType == TRAN_TYPE_ENUM.TRAN_TYPE_REPO_COLL_SUBST_FREE.toInt() ) { substTbl = Repo.getCollSubstTable(coll); if (substTbl.getNumRows() > 0 && substTbl.getInt(1,1) > 0) { substTbl.viewTable(); substId = coll.getFieldInt(TRANF_FIELD.TRANF_COLL_SUBST_ID.toInt()); iVal = CollateralManagement.getSubstitutionMethod(tran, substId); OConsole.oprint("\t\tSubstitution method = [" + TRAN_TYPE_ENUM.fromInt(iVal).toString() + "].\n"); iVal = CollateralManagement.getSubstSettleDate(tran, substId); OConsole.oprint("\t\tSettleDate = [" + OCalendar.formatJd(iVal) + "].\n"); OConsole.oprint("\n\tShowing In/Out sums for a substitution...\n"); dVal = CollateralManagement.getCollateralValueIn(tran, substId); OConsole.oprint("\t\tCollateral Value In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollateralValueOut(tran, substId); OConsole.oprint("\t\tCollateral Value Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsIn(tran, substId); OConsole.oprint("\t\tSettle Proceeds In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollSettleProceedsOut(tran, substId); OConsole.oprint("\t\tSettle Proceeds Out = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountIn(tran, substId); OConsole.oprint("\t\tCash Amount In = [" + dVal + "].\n"); dVal = CollateralManagement.getCollCashAmountOut(tran, substId); OConsole.oprint("\t\tCash Amount Out = [" + dVal + "].\n"); } } } } catch (Exception e) { Util.exitFail("Error viewing data for transaction " + tranNum + ": " + e.toString()); } finally { if (tran != null) { tran.destroy(); } if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetrieveCopyTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table tranViewTbl = null; int tranNum = 27185; int insTranNum = 23373; try { OConsole.oprint("\n\n\nCreating a copy of Repo Tran # [" + tranNum + "]...\n"); tran = Repo.loadTranCopy(tranNum); OConsole.oprint("\n\tAdding collateral with Ins tran # [" + insTranNum + "]...\n"); coll = Repo.addCollateral(tran, insTranNum, 5.0); tranViewTbl = createTranDataTable(coll, "coll_data"); Repo.getAuxTable(tran).viewTable(); // show aux table after loading tran copy and adding a collateral tranViewTbl.viewTable(); // show contents of newly created collateral OConsole.oprint("\n\tTest completed.\n"); } catch (Exception e) { Util.exitFail("Error adding collateral " + tranNum + ": " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); // // add a collateral and calculate the settle price // OConsole.oprint("\tAdding a new collateral with Instrument [" + insNum + "]...\n"); coll = Repo.addCollateral(tran, insNum); coll.setField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt(), 0, "", Integer.toString(COLLATERAL_ACTION_STATUS.COLL_ACTION_STATUS_NEW.toInt())); OConsole.oprint("\tThe integer value of the action status for the collateral is [" + coll.getFieldInt(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); OConsole.oprint("\tThe display value for the action status for the collateral is [" + coll.getField(TRANF_FIELD.TRANF_COLLATERAL_ACTION_STATUS.toInt()) + "]...\n"); Repo.getAuxTable(tran).viewTable(); // show aux table after the collateral status is updated (contains collateral table) // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\n\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); Repo.calculateSettlePrice(coll); Repo.recalculateTran(tran); // // copy the first collateral and calculate the face value // collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); if (nRows > 0) { coll = collTbl.getTran("coll_tran", 1); OConsole.oprint("\n\tCopying collateral with Deal # [" + coll.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()) + "]...\n"); coll = Repo.copyCollateral(coll); // // need to put repo in target mode // settleProceeds = tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt()); OConsole.oprint("\t\tCurrent Repo settle proceeds = [" + settleProceeds + "]...\n"); if (com.olf.openjvs.Math.abs(settleProceeds) < .01) { settleProceeds = 2000000.00; } else { settleProceeds = settleProceeds * 1.2; } OConsole.oprint("\t\tSetting Repo settle proceeds to [" + settleProceeds + "]...\n"); tran.setField(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt(), 0, "", Double.toString(settleProceeds)); // // calculate the face amount of the copied collateral // Repo.calculateFaceValue(coll); } Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added // //delete the last collateral // OConsole.oprint("\n\tDeleting the last collateral...\n"); collTbl = Repo.getCollTranTable(tran); nRows = collTbl.getNumRows(); coll = collTbl.getTran("coll_tran", nRows); Repo.deleteCollateral(coll); Repo.destroyTranTable(collTbl); collTbl = null; Repo.getAuxTable(tran).viewTable(); // show aux table after collateral is added } catch (Exception e) { Util.exitFail("Error editing Collateral for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran; Table repo_aux_table, coll_table; tran_num = 12345; tran = Repo.loadTran(tran_num); repo_aux_table = Repo.getAuxTable(tran); coll_table = repo_aux_table.getTable("coll_table", 1); for (int i = 1; i <= coll_table.getNumRows(); i++){ // setting a value in this manner is NOT recommended, set the collateral TRANF Field instead coll_table.setDouble("haircut", i, 101.5); } try { tran.repoRecalculateTran(); tran.repoProcessTran(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (Exception e) { OConsole.oprint("Error processing transaction " + tran_num + ": " + e.toString()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran, collRepoTran; Table repo_aux_table, coll_table; tran_num = 12345; tran = Transaction.repoLoadTran(tran_num); repo_aux_table = tran.repoGetAuxTable(); coll_table = Repo.getCollTranTable(tran); for (int i = 1; i <= coll_table.getNumRows(); i++){ collRepoTran = coll_table.getTran(1, i); // ... collRepoTran should be the same as tran ... } } }
```

```java
package com.customer.TestRepoAction; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestRepoNew implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; int tran_num = 29655; tran = Repo.CreateNew(); if (Transaction.isNull(tran) == 0) { tran.setInternalBunit(20005); tran.setInternalPortfolio(20002); tran.setExternalBunit(20016); tran.setExternalLentity(20036); if(Repo.addCollateral(tran, tran_num, 9.9)!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error Adding Repo Collateral on transaction #" + tran_num); } tran_num = 29664; if(Repo.addCollateral(tran, tran_num, 6.3)!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error Adding Repo Collateral on transaction #" + tran_num); } Repo.recalculateTran(tran); if (Repo.processTran(tran, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error processing transaction " + tran_num); } } } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RetrieveCopyTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table tranViewTbl = null; int tranNum = 27185; int insTranNum = 23373; try { OConsole.oprint("\n\n\nCreating a copy of Repo Tran # [" + tranNum + "]...\n"); tran = Transaction.repoLoadTranCopy(tranNum); OConsole.oprint("\n\tAdding collateral with Ins tran # [" + insTranNum + "]...\n"); coll = tran.repoAddCollateral(insTranNum, 5.0); tranViewTbl = createTranDataTable(coll, "coll_data"); tran.repoGetAuxTable().viewTable(); // show aux table after loading tran copy and adding a collateral tranViewTbl.viewTable(); // show contents of newly created collateral OConsole.oprint("\n\tTest completed.\n"); } catch (Exception e) { Util.exitFail("Error adding collateral " + tranNum + ": " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; public class HaircutScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20702; OConsole.oprint("\n\n\nTesting the modification of the Haircut script ID...\n\n"); origScriptId = Repo.getHaircutScriptId(); OConsole.oprint("The original Repo Haircut script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getHaircutScriptName(); OConsole.oprint("The original Repo Haircut script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [" + newScriptId + "].\n"); Repo.setHaircutScriptId(newScriptId); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script ID to [0].\n"); Repo.setHaircutScriptId(0); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + scriptName + "].\n"); Repo.setHaircutScriptByName(scriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script ID = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Haircut script Name to [" + origScriptName + "].\n"); Repo.setHaircutScriptByName(origScriptName); scriptId = Repo.getHaircutScriptId(); OConsole.oprint("The Repo Haircut script ID = [" + scriptId + "].\n"); scriptName = Repo.getHaircutScriptName(); OConsole.oprint("The Repo Haircut script Name = [" + scriptName + "].\n"); } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; public class FaceValueScriptIdTest implements IScript { public void execute(IContainerContext context) throws OException { String origScriptName; String scriptName; int scriptId = 0; int origScriptId = 0; int newScriptId = 20320; OConsole.oprint("\n\n\nTesting the modification of the Face Value script ID...\n\n"); origScriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The original Repo Face Value script ID = [" + origScriptId + "].\n"); origScriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The original Repo Face Value script Name = [" + origScriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [" + newScriptId + "].\n"); Repo.setFaceValueScriptId(newScriptId); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script ID to [0].\n"); Repo.setFaceValueScriptId(0); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + scriptName + "].\n"); Repo.setFaceValueScriptByName(scriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script Name = [" + scriptName + "].\n"); OConsole.oprint("\nSetting the Repo Face Value script Name to [" + origScriptName + "].\n"); Repo.setFaceValueScriptByName(origScriptName); scriptId = Repo.getFaceValueScriptId(); OConsole.oprint("The Repo Face Value script ID = [" + scriptId + "].\n"); scriptName = Repo.getFaceValueScriptName(); OConsole.oprint("The Repo Face Value script ID = [" + scriptName + "].\n"); } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateSecurityTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction repoTran = null; Transaction secTran = null; int secInsNum = 24584; Table tranTbl = null; try { OConsole.oprint("\n\nCreating a new Security Lending Repo...\n"); repoTran = Repo.createNew(); OConsole.oprint("\n\tSetting security instrument to [" + secInsNum + "]...\n"); repoTran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", Ref.getName(SHM_USR_TABLES_ENUM.INS_TYPE_TABLE, INS_TYPE_ENUM.security_lending.toInt())); Repo.setSecurityTran(repoTran, secInsNum); // // The deal values are set through the repo transaction // repoTran.setField(TRANF_FIELD.TRANF_NOMINAL.toInt(), 0, "", Double.toString(2000000)); repoTran.setField(TRANF_FIELD.TRANF_PRICE.toInt(), 0, "", Double.toString(98.3)); // // show security transaction values // secTran = Repo.getSecurityTran(repoTran); tranTbl = createTranDataTable(secTran, "Security Tran"); tranTbl.viewTable(); // // add party info, collateral and process deal here // } catch (Exception e) { Util.exitFail("Error creating a Security Transaction : " + e.toString()); } } Table createTranDataTable(Transaction tran, String tblName) { int row; Table dataTbl = null; try { dataTbl = Table.tableNew(tblName); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_NUM.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_TICKER.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_INS_TYPE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOMINAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_PRICE.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_MAT_DATE.toString(), COL_TYPE_ENUM.COL_STRING); dataTbl.addCol(TRANF_FIELD.TRANF_CV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_DEAL_PV.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_CURRENCY.toString(), COL_TYPE_ENUM.COL_INT); dataTbl.addCol(TRANF_FIELD.TRANF_POSITION.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_NOTNL.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_SPOT_PX.toString(), COL_TYPE_ENUM.COL_DOUBLE); dataTbl.addCol(TRANF_FIELD.TRANF_HAIRCUT.toString(), COL_TYPE_ENUM.COL_DOUBLE); if (tran != null) { row = dataTbl.addRow(); dataTbl.setInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_TRAN_NUM.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TICKER.toString(), row, tran.getField(TRANF_FIELD.TRANF_TICKER.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_TRAN_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_TRAN_TYPE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_INS_TYPE.toString(), row, tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_FACE_AMOUNT.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOMINAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOMINAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_PRICE.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_PRICE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_TRADE_YIELD.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_ACCRUAL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SETTLE_PROCEEDS.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_SETTLE_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt())); dataTbl.setString(TRANF_FIELD.TRANF_MAT_DATE.toString(), row, tran.getField(TRANF_FIELD.TRANF_MAT_DATE.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_CV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_CV.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_DEAL_PV.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_DEAL_PV.toInt())); dataTbl.setInt(TRANF_FIELD.TRANF_CURRENCY.toString(), row, tran.getFieldInt(TRANF_FIELD.TRANF_CURRENCY.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_POSITION.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_POSITION.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_NOTNL.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_NOTNL.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_SPOT_PX.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_SPOT_PX.toInt())); dataTbl.setDouble(TRANF_FIELD.TRANF_HAIRCUT.toString(), row, tran.getFieldDouble(TRANF_FIELD.TRANF_HAIRCUT.toInt())); } } catch (Exception e) { Util.exitFail("createTranDataTable: Error adding collateral: " + e.toString()); } return dataTbl; } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; public class RepoMcvTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction repoTran; int tranNum = 12345; double dval; repoTran = Repo.loadTran(tranNum); dval = Repo.getMinimumCollateralValue(repoTran); OConsole.oprint("\n\tMinimum Collateral Value is [" + dval + "]...\n"); } }
```

```java
package com.customer.RepoTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class EditCollateralTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Transaction coll = null; Table collTbl = null; int tranNum = 27184; int insNum = 22408; int nRows; int current, max; double settleProceeds = 0.0; try { tran = Repo.loadTran(tranNum); OConsole.oprint("\n\n\nModifying the collateral for Repo Tran # [" + tranNum + "]...\n"); Repo.getAuxTable(tran).viewTable(); Repo.setCollSubstitutionCount(tran, 2); tran.repoProcessTran(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); Repo.getAuxTable(tran).viewTable(); } catch (Exception e) { Util.exitFail("Error reading Collateral Substitution Count fields for " + tranNum + ": " + e.toString()); } finally { if (collTbl != null) { Repo.destroyTranTable(collTbl); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OException; import com.olf.openjvs.Repo; public class OpenRepoMatureTest implements IScript { public void execute(IContainerContext context) throws OException { try { int tranNum = 73091; Transaction tran = Repo.loadTran(tranNum); Repo.mature(tran); } catch (OException e) { OConsole.oprint(e.getMessage() + "\n"); } return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Repo.undoRoll(54436); } catch (OExceptopn e) { OConsole.oprint(e.getMessage() + "\n"); } return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int currentDateJd = OCalendar.getCurrentSessionDate(); int maturityDateJd = OCalendar.parseString("01-Jan-2001", -1, currentDateJd); Repo.roll(54436, maturityDateJd , 0.0874); } catch (OExceptopn e) { OConsole.oprint(e.getMessage() + "\n"); } return; } }
```

## Provenance

Embedded pages: `Repo.html`, `Repo_1.html`
