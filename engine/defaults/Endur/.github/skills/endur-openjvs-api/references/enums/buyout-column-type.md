# BUYOUT_COLUMN_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BUYOUT_COLUMN_TYPE extends java.lang.Enum< BUYOUT_COLUMN_TYPE >`

No class-level description documented.

## Constants

- `BUYOUT_ACCRUED_INTEREST`
- `BUYOUT_ACTION`
- `BUYOUT_AMORTIZE_METHOD`
- `BUYOUT_AMT`
- `BUYOUT_BOOK`
- `BUYOUT_BUYOUT_METHOD`
- `BUYOUT_CTP_LEGAL`
- `BUYOUT_CTP_UNIT`
- `BUYOUT_DATE`
- `BUYOUT_FX_FORWARD`
- `BUYOUT_FX_SPOT`
- `BUYOUT_MATURITY_DATE`
- `BUYOUT_NEW_NOTNL`
- `BUYOUT_NOTNL_CCY`
- `BUYOUT_NOTNL_UNIT`
- `BUYOUT_ORIG_NOTNL`
- `BUYOUT_PAYMENT_CCY`
- `BUYOUT_PROCEEDS`
- `BUYOUT_PROCEEDS_CALC_METHOD`
- `BUYOUT_REF`
- `BUYOUT_REFINANCE_RATE`
- `BUYOUT_SETTLE_FUTURE_CASH`
- `BUYOUT_SETTLEMENT_DATE`
- `BUYOUT_SPLIT_OUT_BUYOUT_FEE`
- `NUM_BUYOUT_COLUMN_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static BUYOUT_COLUMN_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BUYOUT_COLUMN_TYPE c : BUYOUT_COLUMN_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BUYOUT_COLUMN_TYPE valueOf(java.lang.String name)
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
public static BUYOUT_COLUMN_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (BUYOUT_COLUMN_TYPE c : BUYOUT_COLUMN_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BUYOUT_COLUMN_TYPE.html`, `BUYOUT_COLUMN_TYPE_1.html`
