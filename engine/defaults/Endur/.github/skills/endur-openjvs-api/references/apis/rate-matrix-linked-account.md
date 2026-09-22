# RateMatrixLinkedAccount

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RateMatrixLinkedAccount extends OIntPtr`

Represents an account linked to this rate matrix.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static RateMatrixLinkedAccount wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `includeInRatePropagation`

```java
public void includeInRatePropagation() throws OException
```

Sets this account to be included in rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccount_IncludeInRatePropagation

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); rmla.includeInRatePropagation(); } }

### `excludeFromRatePropagation`

```java
public void excludeFromRatePropagation() throws OException
```

Sets this account to be excluded from rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccount_ExcludeFromRatePropagation

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); rmla.excludeFromRatePropagation(); } }

### `isIncludedInRatePropagation`

```java
public boolean isIncludedInRatePropagation() throws OException
```

Retrieves a flag specifying if this linked account will be included in rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns true if the linked account is included in rate propagation, false otherwise

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccount_IsIncludedInRatePropagation

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); if (rmla.isIncludedInRatePropagation()) { } } }

### `getAccountName`

```java
public java.lang.String getAccountName() throws OException
```

Retrieves a flag specifying if this linked account will be included in rate propagation. MINIMUM_SYSTEM_VERSION: V16

**Returns:** Returns the linked account name

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrixLinkedAccount_GetAccountName

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); String accountName = rmla.getAccountName(); } }

## Source examples

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); rmla.includeInRatePropagation(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); rmla.excludeFromRatePropagation(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); if (rmla.isIncludedInRatePropagation()) { } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); RateMatrixLinkedAccount rmla = rmlas.getLinkedAccount(0); String accountName = rmla.getAccountName(); } }
```

## Provenance

Embedded pages: `RateMatrixLinkedAccount.html`, `RateMatrixLinkedAccount_1.html`
