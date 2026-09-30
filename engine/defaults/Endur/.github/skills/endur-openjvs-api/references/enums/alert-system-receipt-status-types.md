# ALERT_SYSTEM_RECEIPT_STATUS_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ALERT_SYSTEM_RECEIPT_STATUS_TYPES extends java.lang.Enum< ALERT_SYSTEM_RECEIPT_STATUS_TYPES >`

No class-level description documented.

## Constants

- `RECEIPT_ALL`
- `RECEIPT_CLOSED`
- `RECEIPT_OPEN`
- `RECEIPT_READ`
- `RECEIPT_REASSIGNED`
- `RECEIPT_UNREAD`

## Constructors

None documented.

## Methods

### `values`

```java
public static ALERT_SYSTEM_RECEIPT_STATUS_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ALERT_SYSTEM_RECEIPT_STATUS_TYPES c : ALERT_SYSTEM_RECEIPT_STATUS_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ALERT_SYSTEM_RECEIPT_STATUS_TYPES valueOf(java.lang.String name)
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
public static ALERT_SYSTEM_RECEIPT_STATUS_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (ALERT_SYSTEM_RECEIPT_STATUS_TYPES c : ALERT_SYSTEM_RECEIPT_STATUS_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ALERT_SYSTEM_RECEIPT_STATUS_TYPES.html`, `ALERT_SYSTEM_RECEIPT_STATUS_TYPES_1.html`
