# DATE_FORMAT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DATE_FORMAT extends java.lang.Enum< DATE_FORMAT >`

No class-level description documented.

## Constants

- `DATE_FORMAT_DAY`
- `DATE_FORMAT_DAY_NAME`
- `DATE_FORMAT_DAY_OF_MONTH`
- `DATE_FORMAT_DEFAULT`
- `DATE_FORMAT_DIFF`
- `DATE_FORMAT_DLMLY_DASH`
- `DATE_FORMAT_DMLY_NOSLASH`
- `DATE_FORMAT_DMY_NOSLASH`
- `DATE_FORMAT_IMM`
- `DATE_FORMAT_ISO8601`
- `DATE_FORMAT_ISO8601_EXTENDED`
- `DATE_FORMAT_MD_SLASH_IGNORE_YEAR`
- `DATE_FORMAT_MDSY_SLASH`
- `DATE_FORMAT_MDY_PERIOD`
- `DATE_FORMAT_MDY_SLASH`
- `DATE_FORMAT_MINIMAL`
- `DATE_FORMAT_MONTH_NAME`
- `DATE_FORMAT_QUARTER_YEAR`
- `DATE_FORMAT_YEAR_NUMBER`
- `NUM_DATE_FORMAT_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static DATE_FORMAT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DATE_FORMAT c : DATE_FORMAT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DATE_FORMAT valueOf(java.lang.String name)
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
public static DATE_FORMAT fromInt(int id)
```

No description documented.

## Source examples

```java
for (DATE_FORMAT c : DATE_FORMAT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DATE_FORMAT.html`, `DATE_FORMAT_1.html`
