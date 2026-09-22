# RateMatrixLinkedAccounts

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RateMatrixLinkedAccounts extends OIntPtr`

Represents a collection of accounts linked to this rate matrix.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static RateMatrixLinkedAccounts wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `includeForPropagation`

```java
public boolean includeForPropagation(java.lang.String account_name) throws OException
```

Sets the specified account to be included in rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- account_name - The account name to include for propagation

**Returns:** Returns true if the specified account was set to be included in rate propagation. Returns false if the specified account was not set to be included in rate propagation.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccounts_IncludeForPropagation

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rmlas.includeForPropagation("AccountName"); rm.saveWithPropagation(rmlas); } }

### `excludeFromPropagation`

```java
public boolean excludeFromPropagation(java.lang.String account_name) throws OException
```

Sets the specified account to be excluded in rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- account_name - The account name to exclude from propagation

**Returns:** Returns true if the specified account was set to be excluded in rate propagation. Returns false if the specified account was not set to be excluded in rate propagation.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccounts_ExcludeFromPropagation

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rmlas.excludeForPropagation("AccountName"); rm.saveWithPropagation(rmlas); } }

### `includeAllForPropagation`

```java
public boolean includeAllForPropagation() throws OException
```

Sets all accounts to be included in rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns true if any account was set to be included in rate propagation. Returns false no account was not set to be included in rate propagation.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccounts_IncludeAllForPropagation

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rmlas.includeAllForPropagation(); rm.saveWithPropagation(rmlas); } }

### `getLength`

```java
public int getLength() throws OException
```

Retrieves the number of linked accounts in the collection MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns the number of linked accounts in the collection.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccounts_GetLength

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); int length = rmlas.getLength(); for (int curAccount = 0; curAccount < length; curAccount++) { RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(curAccount); } } }

### `getLinkedAccount`

```java
public RateMatrixLinkedAccount getLinkedAccount(int entry) throws OException
```

Retrieves the linked account at the specified index MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- entry - The index of the RateMatrixLinkedAccount object to retrieve from the collection.

**Returns:** Returns the linked account specified by the index.

**Throws**
- OException - An OException will be thrown if the specified entry is negative, or greater than or equal to the value returned by the "getLength" method.

**AvsFunction:** SCRIPT_RateMatrixLinkedAccounts_GetLinkedAccount

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); int length = rmlas.getLength(); for (int curAccount = 0; curAccount < length; curAccount++) { RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(curAccount); } } }

## Source examples

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rmlas.includeForPropagation("AccountName"); rm.saveWithPropagation(rmlas); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rmlas.excludeForPropagation("AccountName"); rm.saveWithPropagation(rmlas); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rmlas.includeAllForPropagation(); rm.saveWithPropagation(rmlas); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); int length = rmlas.getLength(); for (int curAccount = 0; curAccount < length; curAccount++) { RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(curAccount); } } }
```

## Provenance

Embedded pages: `RateMatrixLinkedAccounts.html`, `RateMatrixLinkedAccounts_1.html`
