# RateMatrixEntry

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RateMatrixEntry extends OIntPtr`

Represents an entry in the global rate matrix.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static RateMatrixEntry wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `authorize`

```java
public void authorize() throws OException
```

Authorizes a rate. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 18010 ('Authorize Call-Notice Reset') is required

**Throws**
- OException - An OException will be thrown if the minimum balance is larger than the maximum balance, or if the effective date / minimum balance / maximum balance combination overlaps with another entry.

**AvsFunction:** SCRIPT_RateMatrixEntry_Authorize

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `delete`

```java
public void delete() throws OException
```

Deletes the entry from the rate matrix. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_Delete

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.delete(); rm.save(); } rm.destroy(); } }

### `setEffectiveDate`

```java
public void setEffectiveDate( ODateTime effective_date) throws OException
```

Sets the effective date for the entry. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- effective_date - Effective date for the rate

**Throws**
- OException - OException may be thrown if attempting to modify a RateMatrixEntry that has been deleted, or is at a state of "Authorized"

**AvsFunction:** SCRIPT_RateMatrixEntry_SetEffectiveDate

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `setRate`

```java
public void setRate(double rate) throws OException
```

Sets the rate for the entry. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- rate - The rate for this entry

**Throws**
- OException - OException may be thrown if attempting to modify a RateMatrixEntry that has been deleted, or is at a state of "Authorized"

**AvsFunction:** SCRIPT_RateMatrixEntry_SetRate

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `setMinBalance`

```java
public void setMinBalance(double min_balance) throws OException
```

Sets the minimum balance for the entry. When a new entry is created, the minimum balance is defaulted to the "not applicable" value MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- min_balance - The minimum balance for which this rate applies

**Throws**
- OException - OException may be thrown if attempting to modify a RateMatrixEntry that has been deleted, or is at a state of "Authorized"

**AvsFunction:** SCRIPT_RateMatrixEntry_SetMinBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `setMaxBalance`

```java
public void setMaxBalance(double max_balance) throws OException
```

Sets the maximum balance for the entry. When a new entry is created, the maximum balance is defaulted to the "not applicable" value MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- max_balance - The maximum balance for which this rate applies

**Throws**
- OException - OException may be thrown if attempting to modify a RateMatrixEntry that has been deleted, or is at a state of "Authorized"

**AvsFunction:** SCRIPT_RateMatrixEntry_SetMaxBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `getEffectiveDate`

```java
public ODateTime getEffectiveDate() throws OException
```

Gets the effective date balance for the entry MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetEffectiveDate

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { ODateTime retrievedEffectiveDate = rme.getEffectiveDate(); } rm.destroy(); } }

### `getRate`

```java
public double getRate() throws OException
```

Gets the rate for the entry MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetRate

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { double retrievedRate = rme.getRate(); } rm.destroy(); } }

### `getStatus`

```java
public GLOBAL_RATE_MATRIX_STATUS_ENUM getStatus() throws OException
```

Gets the status for the entry MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetStatus

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { GLOBAL_RATE_MATRIX_STATUS_ENUM status = rme.getStatus(); } rm.destroy(); } }

### `getMinBalance`

```java
public double getMinBalance() throws OException
```

Gets the minimum balance for the entry MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetMinBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { double minimumBalance = rme.getMinBalance(); } rm.destroy(); } }

### `getMaxBalance`

```java
public double getMaxBalance() throws OException
```

Gets the maximum balance for the entry MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetMaxBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { double minimumBalance = rme.getMaxBalance(); } rm.destroy(); } }

### `setMinBalanceNotApplicable`

```java
public void setMinBalanceNotApplicable() throws OException
```

Gets the minimum balance for the entry to the "not applicable" value MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException may be thrown if attempting to modify a RateMatrixEntry that has been deleted, or is at a state of "Authorized"

**AvsFunction:** SCRIPT_RateMatrixEntry_SetMinBalanceNotApplicable

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.setMinBalanceNotApplicable(); rm.save(); } rm.destroy(); } }

### `setMaxBalanceNotApplicable`

```java
public void setMaxBalanceNotApplicable() throws OException
```

Gets the maximum balance for the entry to the "not applicable" value MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException may be thrown if attempting to modify a RateMatrixEntry that has been deleted, or is at a state of "Authorized"

**AvsFunction:** SCRIPT_RateMatrixEntry_SetMaxBalanceNotApplicable

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.setMaxBalanceNotApplicable(); rm.save(); } rm.destroy(); } }

### `copy`

```java
public RateMatrixEntry copy() throws OException
```

Gets the value that represents "maximum balance not applicable" MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_Copy

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { RateMatrixEntry newRme = rme.copy(); rm.save(); } rm.destroy(); } }

### `getMinBalanceNotApplicableValue`

```java
public static double getMinBalanceNotApplicableValue() throws OException
```

Gets the value that represents "minimum balance not applicable" MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetMinBalanceNotApplicableValue

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double minNA = RateMatrixEntry.getMinBalanceNotApplicableValue(); } }

### `getMaxBalanceNotApplicableValue`

```java
public static double getMaxBalanceNotApplicableValue() throws OException
```

Gets the value that represents "maximum balance not applicable" MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntry_GetMaxBalanceNotApplicableValue

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double maxNA = RateMatrixEntry.getMaxBalanceNotApplicableValue(); } }

## Source examples

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.delete(); rm.save(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { ODateTime retrievedEffectiveDate = rme.getEffectiveDate(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { double retrievedRate = rme.getRate(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { GLOBAL_RATE_MATRIX_STATUS_ENUM status = rme.getStatus(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { double minimumBalance = rme.getMinBalance(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { double minimumBalance = rme.getMaxBalance(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.setMinBalanceNotApplicable(); rm.save(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.setMaxBalanceNotApplicable(); rm.save(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { RateMatrixEntry newRme = rme.copy(); rm.save(); } rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double minNA = RateMatrixEntry.getMinBalanceNotApplicableValue(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double maxNA = RateMatrixEntry.getMaxBalanceNotApplicableValue(); } }
```

## Provenance

Embedded pages: `RateMatrixEntry.html`, `RateMatrixEntry_1.html`
