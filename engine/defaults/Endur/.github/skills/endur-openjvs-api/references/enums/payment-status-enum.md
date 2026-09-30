# PAYMENT_STATUS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PAYMENT_STATUS_ENUM extends java.lang.Enum< PAYMENT_STATUS_ENUM >`

No class-level description documented.

## Constants

- `PAYMENT_STATUS_AMENDMENT`
- `PAYMENT_STATUS_COMPLETE`
- `PAYMENT_STATUS_INCOMPLETE`
- `PAYMENT_STATUS_OVERPAID`
- `PAYMENT_STATUS_PAID_IN_FULL`
- `PAYMENT_STATUS_PARTIAL`
- `PAYMENT_STATUS_RETURNED`
- `PAYMENT_STATUS_REVERSAL`
- `PAYMENT_STATUS_UNDERPAID`
- `PAYMENT_STATUS_UNKNOWN`
- `PAYMENT_STATUS_WRITE_OFF`

## Constructors

None documented.

## Methods

### `values`

```java
public static PAYMENT_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PAYMENT_STATUS_ENUM c : PAYMENT_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PAYMENT_STATUS_ENUM valueOf(java.lang.String name)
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
public static PAYMENT_STATUS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (PAYMENT_STATUS_ENUM c : PAYMENT_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PAYMENT_STATUS_ENUM.html`, `PAYMENT_STATUS_ENUM_1.html`
