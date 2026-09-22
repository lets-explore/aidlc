# CommInvCriteria

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CommInvCriteria extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for dealing with commodity inventory criteria.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static CommInvCriteria wrapCPtr(long cPtr, boolean ownPtr)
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

### `getCriteriaId`

```java
public int getCriteriaId() throws OException
```

Gets the commodity inventory criteria id from the criteria object it is called on MINIMUM_SYSTEM_VERSION: V10

**Returns:** Commodity criteria inventory id.

**Throws**
- OException - OException

**AvsFunction:** COMMINV_CriteriaGetId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int portfolio = 1000; int strategy = 600; int location_id = 4000; int unit = 10; CommInvCriteria cic = CommInvCriteria.create(portfolio, strategy, location_id, unit); int cic_id = cic.getCriteriaId(); //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); CommInvCriteria.COMMINV_CriteriaDestroy(cic); } }

### `getPortfolio`

```java
public int getPortfolio() throws OException
```

Gets the location id from the criteria object it is called on MINIMUM_SYSTEM_VERSION: V10

**Returns:** portfolio id

**Throws**
- OException - OException

**AvsFunction:** COMMINV_CriteriaGetPortfolio

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { //Book new inventory deal for the specified cic_id int cicId = 2002; CommInvCriteria cic = CommInvCriteria.create(cicId); int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields like portoflio, strateg ... needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `getStrategy`

```java
public int getStrategy() throws OException
```

Gets the strategy id from the criteria object it is called on MINIMUM_SYSTEM_VERSION: V10

**Returns:** strategy id

**Throws**
- OException - OException

**AvsFunction:** COMMINV_CriteriaGetStrategy

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { //Book new inventory deal for the specified cic_id int cicId = 2002; CommInvCriteria cic = CommInvCriteria.create(cicId); int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields like portoflio, strateg ... needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `getLocation`

```java
public int getLocation() throws OException
```

Gets the location id from the criteria object it is called on MINIMUM_SYSTEM_VERSION: V10

**Returns:** location_id - int

**Throws**
- OException - OException

**AvsFunction:** COMMINV_CriteriaGetLocation

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { //Book new inventory deal for the specified cic_id int cicId = 2002; CommInvCriteria cic = CommInvCriteria.create(cicId); int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields like portoflio, strateg ... needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `getUnit`

```java
public int getUnit() throws OException
```

Gets the unit id from the criteria object it is called on MINIMUM_SYSTEM_VERSION: V10

**Returns:** unit id

**Throws**
- OException - OException

**AvsFunction:** COMMINV_CriteriaGetUnit

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { //Book new inventory deal for the specified cic_id int cicId = 2002; CommInvCriteria cic = CommInvCriteria.create(cicId); int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields like portoflio, strateg ... needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `create`

```java
public static CommInvCriteria create(int int_portfolio_id, int int_strategy_id, int location_id, int unit) throws OException
```

This is a factory method that creates a CommInvCriteria object corresponding to the criteria fields combination provided as argument. The function will get the cic_id associated with this combination and sets it in the object. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of criteria fields (transaction fields) used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. The table comm_inv_criteria is where the link between the criteria fields and their cic_ids is maintained. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- int_portfolio_id - int - internal portfolio id
- int_strategy_id - int - internal strategy id
- location_id - int - location id
- unit - int - unit

**Returns:** CommInvCriteria object

**Throws**
- OException - OException on error

**AvsFunction:** OTK_COMMINV_CriteriaCreateFromCombination

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int portfolio = 1000; int strategy = 600; int location_id = 4000; int unit = 10; CommInvCriteria cic = CommInvCriteria.create(portfolio, strategy, location_id, unit); int cic_id = cic.getCriteriaId(); //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); CommInvCriteria.COMMINV_CriteriaDestroy(cic); } }

### `create`

```java
public static CommInvCriteria create(int cic_id) throws OException
```

This is a factory method that creates a CommInvCriteria object corresponding to the criteria id provided as argument. The function will get the criteria fields combination associated with this id and sets in the object. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of criteria fields (transaction fields) used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. The table comm_inv_criteria is where the link between the criteria fields and their cic_ids is maintained. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- cic_id - int - commodity inventory criteria id

**Returns:** a CommInvCriteria object

**Throws**
- OException - OException on failure

**AvsFunction:** OTK_COMMINV_CriteriaCreateFromId

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { //Book new inventory deal for the specified cic_id int cicId = 2002; CommInvCriteria cic = CommInvCriteria.create(cicId); int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields like portoflio, strateg ... needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `COMMINV_CriteriaDestroy`

```java
public static void COMMINV_CriteriaDestroy( CommInvCriteria cic)
```

No description documented.

**Parameters**
- cic -

**AvsFunction:** COMMINV_CriteriaDestroy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int portfolio = 1000; int strategy = 600; int location_id = 4000; int unit = 10; CommInvCriteria cic = CommInvCriteria.create(portfolio, strategy, location_id, unit); int cic_id = cic.getCriteriaId(); //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); CommInvCriteria.COMMINV_CriteriaDestroy(cic); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int portfolio = 1000; int strategy = 600; int location_id = 4000; int unit = 10; CommInvCriteria cic = CommInvCriteria.create(portfolio, strategy, location_id, unit); int cic_id = cic.getCriteriaId(); //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); CommInvCriteria.COMMINV_CriteriaDestroy(cic); } }
```

```java
package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { //Book new inventory deal for the specified cic_id int cicId = 2002; CommInvCriteria cic = CommInvCriteria.create(cicId); int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields like portoflio, strateg ... needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }
```

## Provenance

Embedded pages: `CommInvCriteria.html`, `CommInvCriteria_1.html`
