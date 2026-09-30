# IDX_FORMAT_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_FORMAT_ENUM extends java.lang.Enum< IDX_FORMAT_ENUM >`

No class-level description documented.

## Constants

- `IDX_FORMAT_ANN_ZERO_RATE`
- `IDX_FORMAT_AVG_RATE`
- `IDX_FORMAT_DF`
- `IDX_FORMAT_NUM`
- `IDX_FORMAT_PRICE`
- `IDX_FORMAT_RATIO`
- `IDX_FORMAT_SURVIVAL`
- `IDX_FORMAT_ZERO_RATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_FORMAT_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_FORMAT_ENUM c : IDX_FORMAT_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_FORMAT_ENUM valueOf(java.lang.String name)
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
public static IDX_FORMAT_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_FORMAT_ENUM c : IDX_FORMAT_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_FORMAT_ENUM.html`, `IDX_FORMAT_ENUM_1.html`
