# JvsExitException

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class JvsExitException extends java.lang.RuntimeException`

This class represents a runtime exception that should not be caught or thrown directly by the user. This exception is handled by OpenJvs context and is here to support some legacy AVS functions like EXIT_Terminate, EXIT_Fail and EXIT_Succeed.

## Constructors

### `JvsExitException`

```java
public JvsExitException(java.lang.String msg)
```

No description documented.

### `JvsExitException`

```java
public JvsExitException(java.lang.String msg, int exitStatus)
```

No description documented.

### `JvsExitException`

```java
public JvsExitException(java.lang.Throwable cause, int exitStatus)
```

No description documented.

## Methods

### `setExitStatus`

```java
public final boolean setExitStatus(int exitStatus)
```

No description documented.

### `getExitStatus`

```java
public int getExitStatus()
```

No description documented.

### `toString`

```java
public java.lang.String toString()
```

No description documented.

**Overrides:** toString in class java.lang.Throwable

## Source examples

No source example documented.

## Provenance

Embedded pages: `JvsExitException.html`, `JvsExitException_1.html`
