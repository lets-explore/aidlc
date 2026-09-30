# RESET_CALC_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RESET_CALC_METHOD extends java.lang.Enum< RESET_CALC_METHOD >`

No class-level description documented.

## Constants

- `RESET_CALC_METHOD_BASKET_VARIANCE`
- `RESET_CALC_METHOD_CONDITIONAL_VARIANCE_SWAP`
- `RESET_CALC_METHOD_CORRELATION_SWAP`
- `RESET_CALC_METHOD_CORRIDOR_VARIANCE_SWAP`
- `RESET_CALC_METHOD_COVARIANCE_SWAP`
- `RESET_CALC_METHOD_DISPERSION`
- `RESET_CALC_METHOD_GAMMA_SWAP`
- `RESET_CALC_METHOD_MAX`
- `RESET_CALC_METHOD_MIN`
- `RESET_CALC_METHOD_PRICE_RETURN`
- `RESET_CALC_METHOD_RANGE_ACCRUAL_FACTOR`
- `RESET_CALC_METHOD_RANKED_CONSTITUENT`
- `RESET_CALC_METHOD_VARIANCE_SWAP`
- `RESET_CALC_METHOD_VOLATILITY_SWAP`

## Constructors

None documented.

## Methods

### `values`

```java
public static RESET_CALC_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RESET_CALC_METHOD c : RESET_CALC_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RESET_CALC_METHOD valueOf(java.lang.String name)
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
public static RESET_CALC_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (RESET_CALC_METHOD c : RESET_CALC_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RESET_CALC_METHOD.html`, `RESET_CALC_METHOD_1.html`
