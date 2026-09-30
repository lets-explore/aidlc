# SDR_MARKET_PARTICIPANT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SDR_MARKET_PARTICIPANT extends java.lang.Enum< SDR_MARKET_PARTICIPANT >`

No class-level description documented.

## Constants

- `SDR_MARKET_PARTICIPANT_DCO`
- `SDR_MARKET_PARTICIPANT_MSP`
- `SDR_MARKET_PARTICIPANT_NON_SD_MSP`
- `SDR_MARKET_PARTICIPANT_SD`
- `SDR_MARKET_PARTICIPANT_UNKNOWN`
- `SDR_MARKET_PARTICIPANT_UNREGULATED`

## Constructors

None documented.

## Methods

### `values`

```java
public static SDR_MARKET_PARTICIPANT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SDR_MARKET_PARTICIPANT c : SDR_MARKET_PARTICIPANT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SDR_MARKET_PARTICIPANT valueOf(java.lang.String name)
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
public static SDR_MARKET_PARTICIPANT fromInt(int id)
```

No description documented.

## Source examples

```java
for (SDR_MARKET_PARTICIPANT c : SDR_MARKET_PARTICIPANT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SDR_MARKET_PARTICIPANT.html`, `SDR_MARKET_PARTICIPANT_1.html`
