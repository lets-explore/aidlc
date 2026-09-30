# SYMBOLIC_DATE_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SYMBOLIC_DATE_TYPE_ENUM extends java.lang.Enum< SYMBOLIC_DATE_TYPE_ENUM >`

No class-level description documented.

## Constants

- `SYMDATE_BOY`
- `SYMDATE_CAL_MONTH`
- `SYMDATE_CAL_QUARTER`
- `SYMDATE_CAL_YEAR`
- `SYMDATE_CDAY`
- `SYMDATE_CDSIMM`
- `SYMDATE_CONTRACT_FOR_MONTH`
- `SYMDATE_D_M_Y`
- `SYMDATE_DATE_SEQ_TAG`
- `SYMDATE_DAY`
- `SYMDATE_EOM`
- `SYMDATE_EOY`
- `SYMDATE_IMM`
- `SYMDATE_IMMC`
- `SYMDATE_ISO8601`
- `SYMDATE_ISO8601_EXTENDED`
- `SYMDATE_M_D_Y`
- `SYMDATE_M_Y`
- `SYMDATE_MONTH`
- `SYMDATE_PARSE_FAIL`
- `SYMDATE_WEEK`
- `SYMDATE_YEAR`

## Constructors

None documented.

## Methods

### `values`

```java
public static SYMBOLIC_DATE_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SYMBOLIC_DATE_TYPE_ENUM c : SYMBOLIC_DATE_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SYMBOLIC_DATE_TYPE_ENUM valueOf(java.lang.String name)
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
public static SYMBOLIC_DATE_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (SYMBOLIC_DATE_TYPE_ENUM c : SYMBOLIC_DATE_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SYMBOLIC_DATE_TYPE_ENUM.html`, `SYMBOLIC_DATE_TYPE_ENUM_1.html`
