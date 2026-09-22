# TradeProcessing

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TradeProcessing extends java.lang.Object`

The functions in this class are called by trade processing operation service plugin stubs. They may also be used in custom plugins.

## Constructors

### `TradeProcessing`

```java
public TradeProcessing()
```

No description documented.

## Methods

### `verifyInstrumentTypeForInternalPortfolio`

```java
public static int verifyInstrumentTypeForInternalPortfolio( Transaction tran) throws OException
```

This method will verify that the transaction's portfolio is authorized to trade the transaction's instrument type. If the portfolio is not authorized, an OException will be thrown. PREREQUISITES: The portfolio should already be set on the transaction. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: This function may be called in any context.

**Parameters**
- tran - The transaction to verify

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED when the portfolio is authorized. Other OLF_RETURN_CODE when it is not. It is sufficient and recommended to surround a call to this function in a try/catch block, as a return value other than OLF_RETURN_SUCCEED will throw an OException automatically. See OpenJVS example.

**Throws**
- OException - OException will be thrown if the portfolio is not authorized to trade the instrument type.

**AvsFunction:** verify_ins_type_for_int_portfolio

**Example:** package com.olf.StandardOperationServicesTrading; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.InitialPluginCategory; import com.olf.openjvs.OException; import com.olf.openjvs.OpService; import com.olf.openjvs.TradeProcessing; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; @InitialPluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_OPS_SVC_TRADE) public class VerifyInstrumentTypeForInternalPortfolio implements IScript { public void execute(IContainerContext context) throws OException { try { for (int numTrans = OpService.retrieveNumTrans(), i = 1; i <= numTrans; i++) { Transaction tran = OpService.retrieveOriginalTran(i); TradeProcessing.verifyInstrumentTypeForInternalPortfolio(tran); } } catch (OException e) { OpService.serviceFail(e.getMessage(), 0); } } }

## Source examples

```java
package com.olf.StandardOperationServicesTrading; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.InitialPluginCategory; import com.olf.openjvs.OException; import com.olf.openjvs.OpService; import com.olf.openjvs.TradeProcessing; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; @InitialPluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_OPS_SVC_TRADE) public class VerifyInstrumentTypeForInternalPortfolio implements IScript { public void execute(IContainerContext context) throws OException { try { for (int numTrans = OpService.retrieveNumTrans(), i = 1; i <= numTrans; i++) { Transaction tran = OpService.retrieveOriginalTran(i); TradeProcessing.verifyInstrumentTypeForInternalPortfolio(tran); } } catch (OException e) { OpService.serviceFail(e.getMessage(), 0); } } }
```

## Provenance

Embedded pages: `TradeProcessing.html`, `TradeProcessing_1.html`
