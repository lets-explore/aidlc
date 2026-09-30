# PSI_RECORD_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PSI_RECORD_STATUS extends java.lang.Enum< PSI_RECORD_STATUS >`

No class-level description documented.

## Constants

- `PSI_STATUS_DELETE_FAILED`
- `PSI_STATUS_DELETED`
- `PSI_STATUS_FAILED`
- `PSI_STATUS_MANUAL_OVERRIDE`
- `PSI_STATUS_PENDING_DELETE`
- `PSI_STATUS_PENDING_SENT`
- `PSI_STATUS_RETRYABLE`
- `PSI_STATUS_SENT`
- `PSI_STATUS_SENT_FAILED`
- `PSI_STATUS_SUCCESS`

## Constructors

None documented.

## Methods

### `values`

```java
public static PSI_RECORD_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PSI_RECORD_STATUS c : PSI_RECORD_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PSI_RECORD_STATUS valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static PSI_RECORD_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (PSI_RECORD_STATUS c : PSI_RECORD_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PSI_RECORD_STATUS.html`, `PSI_RECORD_STATUS_1.html`
