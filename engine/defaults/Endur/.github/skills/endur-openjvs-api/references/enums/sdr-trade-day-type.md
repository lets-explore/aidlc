# SDR_TRADE_DAY_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SDR_TRADE_DAY_TYPE extends java.lang.Enum< SDR_TRADE_DAY_TYPE >`

No class-level description documented.

## Constants

- `SDR_TRADE_DAY_TYPE_BUSINESS`
- `SDR_TRADE_DAY_TYPE_CALENDAR`
- `SDR_TRADE_DAY_TYPE_COMMODITY_BUSINESS`
- `SDR_TRADE_DAY_TYPE_CURRENCY_BUSINESS`
- `SDR_TRADE_DAY_TYPE_EXCHANGE_BUSINESS`
- `SDR_TRADE_DAY_TYPE_GASFLOW`
- `SDR_TRADE_DAY_TYPE_NONE`
- `SDR_TRADE_DAY_TYPE_SCHEDULED_TRADING_DAY`
- `SDR_TRADE_DAY_TYPE_UNKNOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static SDR_TRADE_DAY_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SDR_TRADE_DAY_TYPE c : SDR_TRADE_DAY_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SDR_TRADE_DAY_TYPE valueOf(java.lang.String name)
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
public static SDR_TRADE_DAY_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (SDR_TRADE_DAY_TYPE c : SDR_TRADE_DAY_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SDR_TRADE_DAY_TYPE.html`, `SDR_TRADE_DAY_TYPE_1.html`
