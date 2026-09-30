# IDX_UNIT_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_UNIT_ENUM extends java.lang.Enum< IDX_UNIT_ENUM >`

No class-level description documented.

## Constants

- `IDX_UNIT_BARREL`
- `IDX_UNIT_CURRENCY`
- `IDX_UNIT_GALLON`
- `IDX_UNIT_GIGAJ`
- `IDX_UNIT_MAX_SYSTEM_DEFINED`
- `IDX_UNIT_MAX_USER_DEFINED`
- `IDX_UNIT_MCUBICFT`
- `IDX_UNIT_METRIC_TON`
- `IDX_UNIT_MIN_SYSTEM_DEFINED`
- `IDX_UNIT_MMBTU`
- `IDX_UNIT_MWHR`
- `IDX_UNIT_NUM_UNITS`
- `IDX_UNIT_SECURITIES`
- `IDX_UNIT_SHARE`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_UNIT_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_UNIT_ENUM c : IDX_UNIT_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_UNIT_ENUM valueOf(java.lang.String name)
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
public static IDX_UNIT_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_UNIT_ENUM c : IDX_UNIT_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_UNIT_ENUM.html`, `IDX_UNIT_ENUM_1.html`
