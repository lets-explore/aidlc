# IDX_PURPOSE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_PURPOSE_ENUM extends java.lang.Enum< IDX_PURPOSE_ENUM >`

No class-level description documented.

## Constants

- `IDX_PURPOSE_ASSET_FTP`
- `IDX_PURPOSE_ASSET_PX`
- `IDX_PURPOSE_DEFAULT`
- `IDX_PURPOSE_LIABILITY_FTP`
- `IDX_PURPOSE_LIABILITY_PX`
- `IDX_PURPOSE_MARKET_PRICE`
- `IDX_PURPOSE_PIPELINE`
- `IDX_PURPOSE_PREPAYMENT`
- `IDX_PURPOSE_RISK_MGMT`
- `IDX_PURPOSE_SEVERITY`
- `IDX_PURPOSE_SPEED_FACTORS`
- `IDX_PURPOSE_STD_DEFAULT_ASSUMPTION`
- `IDX_PURPOSE_STORAGE`
- `IDX_PURPOSE_SUPER_INDEX`
- `IDX_PURPOSE_TRADING`
- `IDX_PURPOSE_VALUE_AT_RISK`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_PURPOSE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_PURPOSE_ENUM c : IDX_PURPOSE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_PURPOSE_ENUM valueOf(java.lang.String name)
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
public static IDX_PURPOSE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_PURPOSE_ENUM c : IDX_PURPOSE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_PURPOSE_ENUM.html`, `IDX_PURPOSE_ENUM_1.html`
