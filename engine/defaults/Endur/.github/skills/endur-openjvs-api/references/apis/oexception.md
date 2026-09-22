# OException

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OException extends java.lang.Exception`

This class represents a checked exception that can be thrown by any OpenJvs function

## Constructors

### `OException`

```java
public OException(java.lang.String msg)
```

No description documented.

### `OException`

```java
public OException(java.lang.String msg, int retcode)
```

No description documented.

### `OException`

```java
public OException(java.lang.Throwable cause)
```

No description documented.

### `OException`

```java
public OException(java.lang.Throwable cause, int retcode)
```

No description documented.

## Methods

### `getRetcode`

```java
public int getRetcode()
```

Returns the internal error code set in the exception

**Returns:** the internal error code set in the exception

### `getOlfReturnCode`

```java
public OLF_RETURN_CODE getOlfReturnCode()
```

Return the OLF_RETURN_CODE enumeration set in the exception indicating the error.

**Returns:** the OLF_RETURN_CODE enumeration

**Example:** public class SimpleDbException implements IScript { public void execute(IContainerContext context) throws OException { Table returnTable = context.getReturnTable(); try { DBase.runSql("select * from b_tran"); DBase.createTableOfQueryResults(returnTable); } catch (OException e) { switch (e.getOlfReturnCode()) { case OLF_RETURN_APP_FAILURE: Ask.ok("An exception occurred. OLF_RETURN_APP_FAILURE.\n" + e.getLocalizedMessage()); break; case OLF_RETURN_FATAL_ERROR: Ask.ok("An exception occurred. OLF_RETURN_FATAL_FAILURE.\n" + e.getLocalizedMessage()); break; case OLF_RETURN_RETRYABLE_ERROR: Ask.ok("An exception occurred. OLF_RETURN_RETRYABLE_FAILURE.\n" + e.getLocalizedMessage()); break; default: Ask.ok("An exception occurred. <" + e.getRetcode() + "> " + e.getLocalizedMessage()); break; } } } }

### `setRetcode`

```java
public void setRetcode(int retcode)
```

Sets the internal error code set in the exception

## Source examples

```java
public class SimpleDbException implements IScript { public void execute(IContainerContext context) throws OException { Table returnTable = context.getReturnTable(); try { DBase.runSql("select * from b_tran"); DBase.createTableOfQueryResults(returnTable); } catch (OException e) { switch (e.getOlfReturnCode()) { case OLF_RETURN_APP_FAILURE: Ask.ok("An exception occurred. OLF_RETURN_APP_FAILURE.\n" + e.getLocalizedMessage()); break; case OLF_RETURN_FATAL_ERROR: Ask.ok("An exception occurred. OLF_RETURN_FATAL_FAILURE.\n" + e.getLocalizedMessage()); break; case OLF_RETURN_RETRYABLE_ERROR: Ask.ok("An exception occurred. OLF_RETURN_RETRYABLE_FAILURE.\n" + e.getLocalizedMessage()); break; default: Ask.ok("An exception occurred. <" + e.getRetcode() + "> " + e.getLocalizedMessage()); break; } } } }
```

## Provenance

Embedded pages: `OException.html`, `OException_1.html`
