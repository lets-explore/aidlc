# SDR_LIFECYCLE_TRADE_ACTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SDR_LIFECYCLE_TRADE_ACTION extends java.lang.Enum< SDR_LIFECYCLE_TRADE_ACTION >`

No class-level description documented.

## Constants

- `SDR_LIFECYCLE_TRADE_ACTION_BUST`
- `SDR_LIFECYCLE_TRADE_ACTION_CANCEL`
- `SDR_LIFECYCLE_TRADE_ACTION_CORRECT_ERRORS`
- `SDR_LIFECYCLE_TRADE_ACTION_DCO_GIVEUP`
- `SDR_LIFECYCLE_TRADE_ACTION_EARLY_TERMINATE`
- `SDR_LIFECYCLE_TRADE_ACTION_MODIFIED_TERMS`
- `SDR_LIFECYCLE_TRADE_ACTION_NONE`
- `SDR_LIFECYCLE_TRADE_ACTION_NOVATION`
- `SDR_LIFECYCLE_TRADE_ACTION_NOVATION_A`
- `SDR_LIFECYCLE_TRADE_ACTION_NOVATION_FEE`
- `SDR_LIFECYCLE_TRADE_ACTION_OPTION_EXERCISE`
- `SDR_LIFECYCLE_TRADE_ACTION_PARTIAL_NOVATION`
- `SDR_LIFECYCLE_TRADE_ACTION_PARTIAL_TERMINATE`
- `SDR_LIFECYCLE_TRADE_ACTION_UNKOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static SDR_LIFECYCLE_TRADE_ACTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SDR_LIFECYCLE_TRADE_ACTION c : SDR_LIFECYCLE_TRADE_ACTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SDR_LIFECYCLE_TRADE_ACTION valueOf(java.lang.String name)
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
public static SDR_LIFECYCLE_TRADE_ACTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (SDR_LIFECYCLE_TRADE_ACTION c : SDR_LIFECYCLE_TRADE_ACTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SDR_LIFECYCLE_TRADE_ACTION.html`, `SDR_LIFECYCLE_TRADE_ACTION_1.html`
