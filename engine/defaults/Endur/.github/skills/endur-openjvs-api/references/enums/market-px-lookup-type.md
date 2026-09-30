# MARKET_PX_LOOKUP_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum MARKET_PX_LOOKUP_TYPE extends java.lang.Enum< MARKET_PX_LOOKUP_TYPE >`

No class-level description documented.

## Constants

- `MARKET_PX_LOOKUP_CUSIP`
- `MARKET_PX_LOOKUP_DATE`
- `MARKET_PX_LOOKUP_FROM_CURVE_CONSTRUCTOR`
- `MARKET_PX_LOOKUP_GPT_NAME`
- `MARKET_PX_LOOKUP_ISIN`
- `MARKET_PX_LOOKUP_NONE`
- `MARKET_PX_LOOKUP_TICKER`
- `NUM_MARKET_PX_LOOKUP`

## Constructors

None documented.

## Methods

### `values`

```java
public static MARKET_PX_LOOKUP_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MARKET_PX_LOOKUP_TYPE c : MARKET_PX_LOOKUP_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MARKET_PX_LOOKUP_TYPE valueOf(java.lang.String name)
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
public static MARKET_PX_LOOKUP_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (MARKET_PX_LOOKUP_TYPE c : MARKET_PX_LOOKUP_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MARKET_PX_LOOKUP_TYPE.html`, `MARKET_PX_LOOKUP_TYPE_1.html`
