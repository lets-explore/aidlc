# OLD_PRICING_MODEL_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OLD_PRICING_MODEL_ENUM extends java.lang.Enum< OLD_PRICING_MODEL_ENUM >`

No class-level description documented.

## Constants

- `black_derman_toy_100`
- `black_derman_toy_25`
- `black_derman_toy_400`
- `black_derman_toy_50`
- `black_karasinski_100`
- `black_karasinski_25`
- `black_karasinski_400`
- `black_karasinski_50`
- `bs_corr_vol`
- `hull_white_100`
- `hull_white_25`
- `hull_white_400`
- `hull_white_50`

## Constructors

None documented.

## Methods

### `values`

```java
public static OLD_PRICING_MODEL_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OLD_PRICING_MODEL_ENUM c : OLD_PRICING_MODEL_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OLD_PRICING_MODEL_ENUM valueOf(java.lang.String name)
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
public static OLD_PRICING_MODEL_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (OLD_PRICING_MODEL_ENUM c : OLD_PRICING_MODEL_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OLD_PRICING_MODEL_ENUM.html`, `OLD_PRICING_MODEL_ENUM_1.html`
