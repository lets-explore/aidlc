# VARIANCE_INPUT_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VARIANCE_INPUT_ENUM extends java.lang.Enum< VARIANCE_INPUT_ENUM >`

No class-level description documented.

## Constants

- `DEFAULT_VI`
- `NUM_VARIANCE_INPUT`
- `VI_BID`
- `VI_BO_SPREAD`
- `VI_MID`
- `VI_OFFER`
- `VI_VEGA_SHIFT`

## Constructors

None documented.

## Methods

### `values`

```java
public static VARIANCE_INPUT_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VARIANCE_INPUT_ENUM c : VARIANCE_INPUT_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VARIANCE_INPUT_ENUM valueOf(java.lang.String name)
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
public static VARIANCE_INPUT_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (VARIANCE_INPUT_ENUM c : VARIANCE_INPUT_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VARIANCE_INPUT_ENUM.html`, `VARIANCE_INPUT_ENUM_1.html`
