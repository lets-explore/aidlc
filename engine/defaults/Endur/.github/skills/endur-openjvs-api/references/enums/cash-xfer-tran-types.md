# CASH_XFER_TRAN_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CASH_XFER_TRAN_TYPES extends java.lang.Enum< CASH_XFER_TRAN_TYPES >`

No class-level description documented.

## Constants

- `CASH_XFER_FROM_LINKED_TO_TRAN`
- `CASH_XFER_FROM_PASSTHRU_TRAN`
- `CASH_XFER_FROM_TO_LINKED_TRAN`
- `CASH_XFER_FROM_TO_OFFSET_INS_TRAN`
- `CASH_XFER_FROM_TO_TRAN`
- `CASH_XFER_PASSTHRU_TO_TRAN`

## Constructors

None documented.

## Methods

### `values`

```java
public static CASH_XFER_TRAN_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CASH_XFER_TRAN_TYPES c : CASH_XFER_TRAN_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CASH_XFER_TRAN_TYPES valueOf(java.lang.String name)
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
public static CASH_XFER_TRAN_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (CASH_XFER_TRAN_TYPES c : CASH_XFER_TRAN_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CASH_XFER_TRAN_TYPES.html`, `CASH_XFER_TRAN_TYPES_1.html`
