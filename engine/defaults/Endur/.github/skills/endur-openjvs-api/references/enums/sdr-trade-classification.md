# SDR_TRADE_CLASSIFICATION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SDR_TRADE_CLASSIFICATION extends java.lang.Enum< SDR_TRADE_CLASSIFICATION >`

No class-level description documented.

## Constants

- `SDR_TRADE_CLASSIFICATION_ANTICIPATORY_HEDGE`
- `SDR_TRADE_CLASSIFICATION_BONA_FIDE_HEDGE`
- `SDR_TRADE_CLASSIFICATION_NON_BONA_FIDE_HEDGE`
- `SDR_TRADE_CLASSIFICATION_PORTFOLIO_HEDGE`
- `SDR_TRADE_CLASSIFICATION_SPECULATIVE`
- `SDR_TRADE_CLASSIFICATION_UNDISCLOSED`

## Constructors

None documented.

## Methods

### `values`

```java
public static SDR_TRADE_CLASSIFICATION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SDR_TRADE_CLASSIFICATION c : SDR_TRADE_CLASSIFICATION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SDR_TRADE_CLASSIFICATION valueOf(java.lang.String name)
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
public static SDR_TRADE_CLASSIFICATION fromInt(int id)
```

No description documented.

## Source examples

```java
for (SDR_TRADE_CLASSIFICATION c : SDR_TRADE_CLASSIFICATION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SDR_TRADE_CLASSIFICATION.html`, `SDR_TRADE_CLASSIFICATION_1.html`
