# RateMatrixEntries

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RateMatrixEntries extends OIntPtr`

Represents a collection of RateMatrixEntry objects.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static RateMatrixEntries wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getLength`

```java
public int getLength() throws OException
```

Gets the number of rate matrix entries PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixEntries_GetLength

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllEntries(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }

### `getEntry`

```java
public RateMatrixEntry getEntry(int entry) throws OException
```

Retrieves the specified rate matrix entry PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- entry - index of the entry to retrieve

**Returns:** RateMatrixEntry on success. OException on failure.

**Throws**
- OException - An OException will be thrown if the specified entry is negative, or greater than or equal to the value returned by the "getLength" method.

**AvsFunction:** SCRIPT_RateMatrixEntries_GetEntry

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllEntries(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllEntries(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }
```

## Provenance

Embedded pages: `RateMatrixEntries.html`, `RateMatrixEntries_1.html`
