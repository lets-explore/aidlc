# AVG_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum AVG_TYPE_ENUM extends java.lang.Enum< AVG_TYPE_ENUM >`

No class-level description documented.

## Constants

- `AVGTYPE_ADDITIVE`
- `AVGTYPE_ADDITIVE_CDD`
- `AVGTYPE_ADDITIVE_HDD`
- `AVGTYPE_BACK_WEIGHTED`
- `AVGTYPE_CAL_WEEK_MONTH_API`
- `AVGTYPE_CAL_WEEK_MONTH_GCOAL`
- `AVGTYPE_CALENDAR_MONTH`
- `AVGTYPE_COMP_AVG`
- `AVGTYPE_DCF_WEIGHTED`
- `AVGTYPE_DIGITAL_CDD`
- `AVGTYPE_DIGITAL_HDD`
- `AVGTYPE_DISC_BACK_WEIGHTED`
- `AVGTYPE_DISC_NOTNL_WEIGHTED`
- `AVGTYPE_DISC_UNWEIGHTED`
- `AVGTYPE_DISC_WEIGHTED`
- `AVGTYPE_ERROR`
- `AVGTYPE_IN_RANGE_UNWEIGHTED`
- `AVGTYPE_IN_RANGE_WEIGHTED`
- `AVGTYPE_NOTNL_WEIGHTED`
- `AVGTYPE_UNWEIGHTED`
- `AVGTYPE_WEIGHTED`
- `NUM_AVG_TYPE_ENUM`

## Constructors

None documented.

## Methods

### `values`

```java
public static AVG_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (AVG_TYPE_ENUM c : AVG_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static AVG_TYPE_ENUM valueOf(java.lang.String name)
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
public static AVG_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (AVG_TYPE_ENUM c : AVG_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `AVG_TYPE_ENUM.html`, `AVG_TYPE_ENUM_1.html`
