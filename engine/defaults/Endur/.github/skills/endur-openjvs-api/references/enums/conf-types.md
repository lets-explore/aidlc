# CONF_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CONF_TYPES extends java.lang.Enum< CONF_TYPES >`

No class-level description documented.

## Constants

- `CONF_ADJUSTMENT`
- `CONF_APPROVED`
- `CONF_ATTEMPTING_TO_SEND`
- `CONF_CANCEL_COMPLETE`
- `CONF_CANCEL_GENERATION`
- `CONF_CANCEL_REJECTED`
- `CONF_CLOSED`
- `CONF_CLOSED_CANCEL`
- `CONF_COMPLETE`
- `CONF_COMPLETED`
- `CONF_FAILED`
- `CONF_GENERATE`
- `CONF_INCOMPLETE`
- `CONF_INCOMPLETE_RESET`
- `CONF_KNOWN`
- `CONF_MATCHED`
- `CONF_MATCHED_IN_TOLERANCE`
- `CONF_MISMATCHED`
- `CONF_NON_VALID`
- `CONF_OTHER_PARTY`
- `CONF_OUTBOUND`
- `CONF_RE_GENERATE`
- `CONF_REC_SIGNED`
- `CONF_REC_UNSIGNED`
- `CONF_RECEIVE`
- `CONF_REJECTED`
- `CONF_RELEASED`
- `CONF_RELEASED_TO_CANCEL`
- `CONF_RESET`
- `CONF_RET_SIGNED`
- `CONF_RET_UNSIGNED`
- `CONF_REVERSE_MATCH`
- `CONF_SEND_FAX`
- `CONF_TIMEOUT`
- `CONF_UNKNOWN`
- `NUM_CONF`

## Constructors

None documented.

## Methods

### `values`

```java
public static CONF_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CONF_TYPES c : CONF_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CONF_TYPES valueOf(java.lang.String name)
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
public static CONF_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (CONF_TYPES c : CONF_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CONF_TYPES.html`, `CONF_TYPES_1.html`
