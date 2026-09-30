# YIELD_CALC_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum YIELD_CALC_METHOD extends java.lang.Enum< YIELD_CALC_METHOD >`

No class-level description documented.

## Constants

- `YCM_AVERAGE`
- `YCM_BRAZILIAN_LTN`
- `YCM_BRAZILIAN_NTN`
- `YCM_BTPS_TRUE`
- `YCM_CHILEAN_BOND`
- `YCM_FINAL_TRUE`
- `YCM_JPY_SIMPLE`
- `YCM_LINEAR_INTERPOLATION`
- `YCM_MONEY_MARKET`
- `YCM_NONE`
- `YCM_SIMPLE_TO_NEXT`
- `YCM_STAND_AMORT`
- `YCM_STANDARD`
- `YCM_TRUE`
- `YCM_TRUE_PERIOD`
- `YCM_TRUE_PERIOD_FIXED`
- `YCM_UK_ILB_STOCK`

## Constructors

None documented.

## Methods

### `values`

```java
public static YIELD_CALC_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (YIELD_CALC_METHOD c : YIELD_CALC_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static YIELD_CALC_METHOD valueOf(java.lang.String name)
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
public static YIELD_CALC_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (YIELD_CALC_METHOD c : YIELD_CALC_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `YIELD_CALC_METHOD.html`, `YIELD_CALC_METHOD_1.html`
