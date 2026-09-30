# BUYOUT_CALLED_FROM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BUYOUT_CALLED_FROM extends java.lang.Enum< BUYOUT_CALLED_FROM >`

No class-level description documented.

## Constants

- `BUYOUT_FROM_GENERIC_BLOTTER`
- `BUYOUT_FROM_TRADE_BLOTTER`
- `BUYOUT_FROM_TRADER_DESKTOP`
- `BUYOUT_FROM_TRANSACTION`

## Constructors

None documented.

## Methods

### `values`

```java
public static BUYOUT_CALLED_FROM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BUYOUT_CALLED_FROM c : BUYOUT_CALLED_FROM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BUYOUT_CALLED_FROM valueOf(java.lang.String name)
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
public static BUYOUT_CALLED_FROM fromInt(int id)
```

No description documented.

## Source examples

```java
for (BUYOUT_CALLED_FROM c : BUYOUT_CALLED_FROM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BUYOUT_CALLED_FROM.html`, `BUYOUT_CALLED_FROM_1.html`
