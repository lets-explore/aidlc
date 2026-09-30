# EQUITY_DIVIDEND_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum EQUITY_DIVIDEND_TYPE extends java.lang.Enum< EQUITY_DIVIDEND_TYPE >`

No class-level description documented.

## Constants

- `EQUITY_DIVIDEND_TYPE_CONTINUOUS_YIELD`
- `EQUITY_DIVIDEND_TYPE_DISCRETE`
- `EQUITY_DIVIDEND_TYPE_FINAL`
- `EQUITY_DIVIDEND_TYPE_INTERIM`
- `EQUITY_DIVIDEND_TYPE_PERPETUAL_DISCRETE`
- `EQUITY_DIVIDEND_TYPE_REGULAR`
- `EQUITY_DIVIDEND_TYPE_SPECIAL`

## Constructors

None documented.

## Methods

### `values`

```java
public static EQUITY_DIVIDEND_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (EQUITY_DIVIDEND_TYPE c : EQUITY_DIVIDEND_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static EQUITY_DIVIDEND_TYPE valueOf(java.lang.String name)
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
public static EQUITY_DIVIDEND_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (EQUITY_DIVIDEND_TYPE c : EQUITY_DIVIDEND_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `EQUITY_DIVIDEND_TYPE.html`, `EQUITY_DIVIDEND_TYPE_1.html`
