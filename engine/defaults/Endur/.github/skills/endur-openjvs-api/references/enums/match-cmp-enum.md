# MATCH_CMP_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum MATCH_CMP_ENUM extends java.lang.Enum< MATCH_CMP_ENUM >`

No class-level description documented.

## Constants

- `MATCH_COLUMN_EQ`
- `MATCH_COLUMN_GE`
- `MATCH_COLUMN_GT`
- `MATCH_COLUMN_LE`
- `MATCH_COLUMN_LT`
- `MATCH_COLUMN_NE`
- `MATCH_EQ`
- `MATCH_GE`
- `MATCH_GT`
- `MATCH_LE`
- `MATCH_LT`
- `MATCH_NE`
- `MATCH_ROW_TYPE`
- `NUM_MATCH_CMP`

## Constructors

None documented.

## Methods

### `values`

```java
public static MATCH_CMP_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MATCH_CMP_ENUM c : MATCH_CMP_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MATCH_CMP_ENUM valueOf(java.lang.String name)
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
public static MATCH_CMP_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (MATCH_CMP_ENUM c : MATCH_CMP_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MATCH_CMP_ENUM.html`, `MATCH_CMP_ENUM_1.html`
