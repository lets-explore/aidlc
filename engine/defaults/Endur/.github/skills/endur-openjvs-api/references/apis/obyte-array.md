# OByteArray

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OByteArray extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for converting an umanmaged olf byte array to a managed byte array

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static OByteArray wrapCPtr(long cPtr, boolean ownPtr)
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

### `toByteArray`

```java
public byte[] toByteArray() throws OException
```

No description documented.

**Throws**
- OException

### `createFromByteArray`

```java
public static OByteArray createFromByteArray(byte[] bytearray) throws OException
```

No description documented.

**Throws**
- OException

### `clear`

```java
public void clear()
```

No description documented.

### `OByteArray_Destroy`

```java
public static void OByteArray_Destroy( OByteArray ba_jvsgiveupownership)
```

No description documented.

**Parameters**
- ba_jvsgiveupownership -

**AvsFunction:** BYTE_ARRAY_Destroy

### `create`

```java
public static OByteArray create()
```

No description documented.

**AvsFunction:** BYTE_ARRAY_Create

## Source examples

No source example documented.

## Provenance

Embedded pages: `OByteArray.html`, `OByteArray_1.html`
