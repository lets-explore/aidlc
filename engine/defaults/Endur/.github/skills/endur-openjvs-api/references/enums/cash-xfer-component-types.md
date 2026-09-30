# CASH_XFER_COMPONENT_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CASH_XFER_COMPONENT_TYPES extends java.lang.Enum< CASH_XFER_COMPONENT_TYPES >`

No class-level description documented.

## Constants

- `CASH_XFER_FROM_ACCOUNT`
- `CASH_XFER_FROM_LINKED_ACCOUNT`
- `CASH_XFER_PASSTHRU_ACCOUNT`
- `CASH_XFER_TO_ACCOUNT`
- `CASH_XFER_TO_LINKED_ACCOUNT`
- `NUM_CASH_XFER_COMPONENT_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static CASH_XFER_COMPONENT_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CASH_XFER_COMPONENT_TYPES c : CASH_XFER_COMPONENT_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CASH_XFER_COMPONENT_TYPES valueOf(java.lang.String name)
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
public static CASH_XFER_COMPONENT_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (CASH_XFER_COMPONENT_TYPES c : CASH_XFER_COMPONENT_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CASH_XFER_COMPONENT_TYPES.html`, `CASH_XFER_COMPONENT_TYPES_1.html`
