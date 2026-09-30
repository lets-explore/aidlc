# IDX_MARKET_DATA_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_MARKET_DATA_TYPE_ENUM extends java.lang.Enum< IDX_MARKET_DATA_TYPE_ENUM >`

No class-level description documented.

## Constants

- `IDX_MARKET_DATA_TYPE_ACCOUNTING`
- `IDX_MARKET_DATA_TYPE_CLOSING`
- `IDX_MARKET_DATA_TYPE_PERSONAL`
- `IDX_MARKET_DATA_TYPE_SNAPSHOT`
- `IDX_MARKET_DATA_TYPE_UNIVERSAL`
- `IDX_MARKET_DATA_TYPE_USER_DEFINED_START`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_MARKET_DATA_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_MARKET_DATA_TYPE_ENUM c : IDX_MARKET_DATA_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_MARKET_DATA_TYPE_ENUM valueOf(java.lang.String name)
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
public static IDX_MARKET_DATA_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_MARKET_DATA_TYPE_ENUM c : IDX_MARKET_DATA_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_MARKET_DATA_TYPE_ENUM.html`, `IDX_MARKET_DATA_TYPE_ENUM_1.html`
