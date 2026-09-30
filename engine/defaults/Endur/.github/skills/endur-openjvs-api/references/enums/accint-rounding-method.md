# ACCINT_ROUNDING_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACCINT_ROUNDING_METHOD extends java.lang.Enum< ACCINT_ROUNDING_METHOD >`

No class-level description documented.

## Constants

- `AIRM_NO_ROUNDING`
- `AIRM_RAW_ACCRUED`
- `AIRM_ROUND_ACCRUAL_ALL_IN_RATE`
- `AIRM_ROUND_RATE_FACTOR`
- `AIRM_TRADE_ACCRUED`
- `AIRM_TRUNCATE_RATE_FACTOR`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACCINT_ROUNDING_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACCINT_ROUNDING_METHOD c : ACCINT_ROUNDING_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACCINT_ROUNDING_METHOD valueOf(java.lang.String name)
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
public static ACCINT_ROUNDING_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACCINT_ROUNDING_METHOD c : ACCINT_ROUNDING_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACCINT_ROUNDING_METHOD.html`
