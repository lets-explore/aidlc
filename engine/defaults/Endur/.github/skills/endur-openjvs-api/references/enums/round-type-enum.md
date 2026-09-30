# ROUND_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ROUND_TYPE_ENUM extends java.lang.Enum< ROUND_TYPE_ENUM >`

No class-level description documented.

## Constants

- `ROUND`
- `ROUND_DOWN`
- `ROUND_FULL_RANGE`
- `ROUND_NEAREST_DOWN`
- `ROUND_NEAREST_UP`
- `ROUND_NONE`
- `ROUND_PROCEEDS_PER_CONTRACT`
- `ROUND_UP`
- `ROUNDING_MASK`
- `TRUNCATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static ROUND_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ROUND_TYPE_ENUM c : ROUND_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ROUND_TYPE_ENUM valueOf(java.lang.String name)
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
public static ROUND_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (ROUND_TYPE_ENUM c : ROUND_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ROUND_TYPE_ENUM.html`, `ROUND_TYPE_ENUM_1.html`
