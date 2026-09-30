# RESET_CONV_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RESET_CONV_ENUM extends java.lang.Enum< RESET_CONV_ENUM >`

No class-level description documented.

## Constants

- `NUM_RESET_CONV_ENUM`
- `RESETCONV_BARRIER`
- `RESETCONV_BARRIER_STD`
- `RESETCONV_CALCONTR`
- `RESETCONV_CALENDAR`
- `RESETCONV_CONTRACT`
- `RESETCONV_CONTRACT_MONTH_EXPIRATION_DATE`
- `RESETCONV_CYCLE_PIPELINE`
- `RESETCONV_DAILY`
- `RESETCONV_DAILY_ALL`
- `RESETCONV_DAILY_ALL_CONTRACT`
- `RESETCONV_DAILY_ALL_DELIVERY_PERIOD`
- `RESETCONV_DAILY_FOLLOW`
- `RESETCONV_DAILY_GAS`
- `RESETCONV_DAILY_ROLL`
- `RESETCONV_DAY_AHEAD`
- `RESETCONV_DAY_N`
- `RESETCONV_DELIVERY_MONTH`
- `RESETCONV_DELIVERY_MONTH_DEFERRED`
- `RESETCONV_DELIVERY_PERIOD`
- `RESETCONV_ERROR`
- `RESETCONV_EVENT_DATE`
- `RESETCONV_FLEXIBLE_PRICING`
- `RESETCONV_FRIDAY`
- `RESETCONV_FROM_GENERATOR`
- `RESETCONV_IN_ARREARS`
- `RESETCONV_IN_ARREARS_0D`
- `RESETCONV_LME_LOOKALIKE`
- `RESETCONV_LME_PROMPT`
- `RESETCONV_MONDAY`
- `RESETCONV_MTL_BULLET_C`
- `RESETCONV_NONE`
- `RESETCONV_NORMAL`
- `RESETCONV_NORMAL_BE`
- `RESETCONV_NORMAL_COMM`
- `RESETCONV_PAYMENT`
- `RESETCONV_PRIOR_DELIVERY_MONTH`
- `RESETCONV_PX_INDEXED`
- `RESETCONV_PX_INDEXED_INARREARS`
- `RESETCONV_RESERVED_1`
- `RESETCONV_RESERVED_2`
- `RESETCONV_RESERVED_3`
- `RESETCONV_RESET_DATE`
- `RESETCONV_THURSDAY`
- `RESETCONV_TRADE_DATE`
- `RESETCONV_TUESDAY`
- `RESETCONV_UNSHIFTED_BOUNDARY`
- `RESETCONV_VALUE_DATE`
- `RESETCONV_WEDNESDAY`
- `RESETCONV_WEEK_AHEAD`
- `RESETCONV_XTH`

## Constructors

None documented.

## Methods

### `values`

```java
public static RESET_CONV_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RESET_CONV_ENUM c : RESET_CONV_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RESET_CONV_ENUM valueOf(java.lang.String name)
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
public static RESET_CONV_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (RESET_CONV_ENUM c : RESET_CONV_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RESET_CONV_ENUM.html`, `RESET_CONV_ENUM_1.html`
