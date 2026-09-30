# COL_FORMAT_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COL_FORMAT_TYPE_ENUM extends java.lang.Enum< COL_FORMAT_TYPE_ENUM >`

No class-level description documented.

## Constants

- `FMT_100_MINUS_RATE`
- `FMT_128TH`
- `FMT_32ND`
- `FMT_64TH`
- `FMT_ABS_NOTNL_ACCT`
- `FMT_ABS_POOL_FACTOR`
- `FMT_BOOL`
- `FMT_BPS`
- `FMT_BYTE_ARRAY_AS_STRING`
- `FMT_BYTE_ARRAY_AS_TABLE`
- `FMT_COLOR_ID`
- `FMT_CUSTOM`
- `FMT_DATE`
- `FMT_DATE_DAY_START_TIME`
- `FMT_DATE_DAY_START_TIME_END`
- `FMT_DATE_ENCODING`
- `FMT_DATE_NOHOL`
- `FMT_DATE_TIME`
- `FMT_DATE_TIME_24HR`
- `FMT_DATE_TIME_24HR_END`
- `FMT_DATE_WKDAY`
- `FMT_DEBIT_CREDIT`
- `FMT_DOUBLE`
- `FMT_DOUBLE_STRIP`
- `FMT_HEX`
- `FMT_HOUR_ENCODING`
- `FMT_IBAN`
- `FMT_ICON`
- `FMT_ICON_LIST`
- `FMT_INT`
- `FMT_INT_DIGIT_GROUPING`
- `FMT_INT_HIDE_ZERO`
- `FMT_INT_LEADING_ZEROS`
- `FMT_IVL_LIST`
- `FMT_IVL_LIST_ARRAY`
- `FMT_LATITUDE`
- `FMT_LONGITUDE`
- `FMT_MINUTE_ENCODING`
- `FMT_NONE`
- `FMT_NOTNL`
- `FMT_NOTNL_ACCT`
- `FMT_NOTNL_CCY`
- `FMT_NOTNL_DECIMALS`
- `FMT_NOTNL_MIN_MAX`
- `FMT_NOTNL_STRIP`
- `FMT_PARENT_CHILD`
- `FMT_PERCENTAGE`
- `FMT_PRICE`
- `FMT_PYMT_PERIOD`
- `FMT_RATE`
- `FMT_REF`
- `FMT_TIME`
- `FMT_TIME_24HR`
- `FMT_TIME_24HR_END`
- `FMT_TIME_HOUR_OF_DAY`
- `FMT_TOOLSET_RATE`
- `FMT_TRAN_SNAPSHOT`
- `FMT_TRANF`
- `FMT_UINT`
- `FMT_VAR_NOTNL`
- `FMT_VOL_NOTNL`
- `FMT_VOLUME`
- `NUM_COL_FORMAT_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static COL_FORMAT_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COL_FORMAT_TYPE_ENUM c : COL_FORMAT_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COL_FORMAT_TYPE_ENUM valueOf(java.lang.String name)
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
public static COL_FORMAT_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (COL_FORMAT_TYPE_ENUM c : COL_FORMAT_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COL_FORMAT_TYPE_ENUM.html`, `COL_FORMAT_TYPE_ENUM_1.html`
