# RateMatrixKey

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RateMatrixKey extends OIntPtr`

Represents a key into the global rate matrix. This object can be used to find entries in the rate matrix.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static RateMatrixKey wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getEffectiveDate`

```java
public ODateTime getEffectiveDate() throws OException
```

Gets the effective date. MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns the effective date on success. An OException will be thrown on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixKey_GetEffectiveDate

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); ODateTime retrievedEffectiveDate = rmk.getEffectiveDate(); rm.destroy(); } }

### `getMinBalance`

```java
public double getMinBalance() throws OException
```

Gets the minimum balance. MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns the minimum balance on success. An OException will be thrown on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixKey_GetMinBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); double retrievedMinBalance = rmk.getMinBalance(); rm.destroy(); } }

### `getMaxBalance`

```java
public double getMaxBalance() throws OException
```

Gets the maximum balance. MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns the maximum balance on success. An OException will be thrown on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixKey_GetMaxBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); double retrievedMaxBalance = rmk.getMaxBalance(); rm.destroy(); } }

### `setEffectiveDate`

```java
public void setEffectiveDate( ODateTime effective_date) throws OException
```

Sets the effective date. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixKey_SetEffectiveDate

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.authorize(); rm.save(); } rm.destroy(); } }

### `setMinBalance`

```java
public void setMinBalance(double min_balance) throws OException
```

Sets the minimum balance. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixKey_SetMinBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.authorize(); rm.save(); } rm.destroy(); } }

### `setMaxBalance`

```java
public void setMaxBalance(double max_balance) throws OException
```

Sets the maximum balance. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixKey_SetMaxBalance

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.authorize(); rm.save(); } rm.destroy(); } }

## Source examples

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); ODateTime retrievedEffectiveDate = rmk.getEffectiveDate(); rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); double retrievedMinBalance = rmk.getMinBalance(); rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); double retrievedMaxBalance = rmk.getMaxBalance(); rm.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.authorize(); rm.save(); } rm.destroy(); } }
```

## Provenance

Embedded pages: `RateMatrixKey.html`, `RateMatrixKey_1.html`
