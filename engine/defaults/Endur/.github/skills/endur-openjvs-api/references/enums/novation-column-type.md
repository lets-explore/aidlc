# NOVATION_COLUMN_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOVATION_COLUMN_TYPE extends java.lang.Enum< NOVATION_COLUMN_TYPE >`

No class-level description documented.

## Constants

- `NOVATION_ACTION`
- `NOVATION_AMT`
- `NOVATION_AUTO_BUYOUT`
- `NOVATION_CTP_LEGAL`
- `NOVATION_CTP_UNIT`
- `NOVATION_DATE`
- `NOVATION_FEE_AMOUNT`
- `NOVATION_FEE_CALC_METHOD`
- `NOVATION_FEE_DUE_DATE`
- `NOVATION_FULL_FIRST_CALC_PERIOD`
- `NOVATION_FX_SPOT`
- `NOVATION_MATURITY_DATE`
- `NOVATION_NOTNL_CCY`
- `NOVATION_NOTNL_UNIT`
- `NOVATION_ORIG_NOTNL`
- `NOVATION_PAYABLE_BY`
- `NOVATION_PAYABLE_TO`
- `NOVATION_PYMT_CCY`
- `NOVATION_REMAINING_PARTY`
- `NOVATION_REMAINING_PARTY_CONSENT`
- `NOVATION_TRANSFEREE`
- `NOVATION_TRANSFEROR`
- `NUM_NOVATION_COLUMN_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOVATION_COLUMN_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOVATION_COLUMN_TYPE c : NOVATION_COLUMN_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOVATION_COLUMN_TYPE valueOf(java.lang.String name)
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
public static NOVATION_COLUMN_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOVATION_COLUMN_TYPE c : NOVATION_COLUMN_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOVATION_COLUMN_TYPE.html`, `NOVATION_COLUMN_TYPE_1.html`
