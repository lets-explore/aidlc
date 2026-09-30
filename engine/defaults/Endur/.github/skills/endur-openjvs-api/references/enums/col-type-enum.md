# COL_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COL_TYPE_ENUM extends java.lang.Enum< COL_TYPE_ENUM >`

No class-level description documented.

## Constants

- `COL_BYTE_ARRAY`
- `COL_CELL`
- `COL_CLOB`
- `COL_DATE`
- `COL_DATE_TIME`
- `COL_DATE_TIME_ARRAY`
- `COL_DOUBLE`
- `COL_DOUBLE_ARRAY`
- `COL_ERROR`
- `COL_HEADER`
- `COL_HPA`
- `COL_INT`
- `COL_INT_ARRAY`
- `COL_INT64`
- `COL_INVALID`
- `COL_IVL_LIST`
- `COL_MSEL_IVL_LIST`
- `COL_PTR`
- `COL_SSEL_IVL_LIST`
- `COL_STRING`
- `COL_STRING_ARRAY`
- `COL_TABLE`
- `COL_TRAN`
- `COL_UINT`
- `COL_UINT64`
- `COL_XML`
- `NUM_COL_TYPE_ENUM`
- `ROW_HEADER`

## Constructors

None documented.

## Methods

### `values`

```java
public static COL_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COL_TYPE_ENUM c : COL_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COL_TYPE_ENUM valueOf(java.lang.String name)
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
public static COL_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (COL_TYPE_ENUM c : COL_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COL_TYPE_ENUM.html`, `COL_TYPE_ENUM_1.html`
